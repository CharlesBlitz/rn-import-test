import React, {useRef, useState} from 'react';
import {Dimensions, Image, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import * as ImagePicker from 'react-native-image-picker';
import {useFormik} from 'formik';
import * as Yup from 'yup'; // Для валидации
import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import AddImageBottomSheet from '../../../components/general/AddImageBottomSheet';
import TextField from '../../../components/general/TextField';
import styles from './styles';
import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';
import {editClone} from '../../../lib/slice/clonesSlice';
import ErrorMessage from '../../../components/general/ErrorMessage';

// Валидация через Yup
const validationSchema = Yup.object().shape({

  name: Yup.string()
    .test(
      'trim-start-end',
      'Name cannot start or end with spaces',
      value => value && value.trim() === value,
    )
    .min(1, 'Name cannot be empty')
    .max(20, 'Name cannot exceed 20 characters')
    .required('Name is required'),

  description: Yup.string()
    .test(
      'trim-start-end',
      'Description cannot start or end with spaces',
      value => value && value.trim() === value,
    )
    .min(1, 'Description cannot be empty')
    .max(75, 'Description cannot exceed 75 characters')
    .required('Description is required'),
});

const EditCloneScreen = props => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const refRBSheet = useRef();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const {height, width} = Dimensions.get('screen');
  const aspectRatio = height / width;
  const clone = props?.route?.params || {};

  const formik = useFormik({
    initialValues: {
      id: clone.id || '',
      name: clone.name || '',
      description: clone.description || '',
      image: clone.image || null, // Добавляем поле image в initialValues
    },
    validationSchema,
    onSubmit: values => {
      dispatch(
        editClone({
          ...values,
          image: image || values.image, // Используем изображение из состояния или initialValues
        }),
      );
      navigation.pop();
    },
  });

  const addCameraImage = async () => {
    const options = {
      title: 'Сделать фото',
      mediaType: 'photo',
      cameraType: 'front',
      quality: 1,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    await ImagePicker.launchCamera(options, response => {
      if (!response.didCancel && !response.error) {
        const imageUri = response.uri || response.assets?.[0]?.uri;
        setImage(imageUri);
      }
    });
  };

  const addImage = async () => {
    const options = {
      title: 'Выбрать изображение',
      mediaType: 'photo',
      quality: 1,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    await ImagePicker.launchImageLibrary(options, response => {
      if (!response.didCancel && !response.error) {
        const imageUri = response.uri || response.assets?.[0]?.uri;
        setImage(imageUri);
        refRBSheet.current.close();
      }
    });
  };

  const removeImage = () => {
    setImage(null);
  };

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <View>
            <BackButton props={navigation} />
          </View>
          <Content style={styles.content}>
            <TouchableOpacity onPress={() => refRBSheet.current.open()}>
              <Image
                source={
                  image
                    ? {uri: image}
                    : typeof clone.image === 'string'
                    ? {uri: clone.image}
                    : clone.image
                }
                style={styles.cloneImage}
              />
            </TouchableOpacity>
            <View style={{width: '100%'}}>
              <TextField
                placeholder="Name your clone"
                placeholderTextColor={colors.gray}
                onChangeText={formik.handleChange('name')}
                onBlur={formik.handleBlur('name')}
                value={formik.values.name}
                style={{
                  height: 60 * scale,
                  width: '100%',
                  paddingLeft: 20 * scale,
                  color: colors.white,
                }}
              />
              {formik.touched.name && formik.errors.name && (
                <ErrorMessage error={formik.errors.name} />
              )}
            </View>
            <View
              style={{
                marginTop: 20 * scale,
                marginBottom: 35 * scale,
                width: '100%',
              }}>
              <Text
                style={{
                  fontSize: 16 * scale,
                  fontWeight: '700',
                  color: colors.white,
                  marginBottom: 10 * scale,
                }}>
                {'Description'}
              </Text>
              <TextField
                placeholder="Describe your clone"
                placeholderTextColor={colors.gray}
                onChangeText={formik.handleChange('description')}
                onBlur={formik.handleBlur('description')}
                value={formik.values.description}
                multiline={true}
                numberOfLines={5}
                style={{
                  height: 150 * scale,
                  paddingHorizontal: 15 * scale,
                  paddingTop: 10 * scale,
                  color: colors.white,
                }}
              />
              {formik.touched.description && formik.errors.description && (
                <ErrorMessage error={formik.errors.description} />
              )}
            </View>
            <TouchableOpacity
              style={{
                ...styles.button,
                backgroundColor:
                  Object.keys(formik.errors).length > 0
                    ? colors.gray
                    : colors.green,
              }}
              disabled={Object.keys(formik.errors).length > 0}
              onPress={formik.handleSubmit}>
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, {backgroundColor: colors.charcoal}]}
              onPress={() => navigation.pop()}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </Content>
        </>
      )}
      <AddImageBottomSheet
        ref={refRBSheet}
        height={300}
        title="Choose photo"
        options={[
          {label: 'Choose from library', action: addImage},
          {label: 'Take photo', action: addCameraImage},
          ...(image
            ? [
                {
                  label: 'Remove current photo',
                  action: removeImage,
                  color: colors.red,
                },
              ]
            : []),
        ]}
      />
    </Container>
  );
};

export default EditCloneScreen;
