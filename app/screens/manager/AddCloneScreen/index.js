import React, {useRef, useState} from 'react';
import {Dimensions, Image, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import * as ImagePicker from 'react-native-image-picker';
import {Formik} from 'formik';
import * as Yup from 'yup'; // Для валидации
import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ComingModal from '../../../components/general/ComingModal';
import images from '../../../config/images';
import styles from './styles';
import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';
import TextField from '../../../components/general/TextField';
import NoImageCloneIcon from '../../../assets/icons/NoImageCloneIcon';
import {addClone} from '../../../lib/slice/clonesSlice';
import AddImageBottomSheet from '../../../components/general/AddImageBottomSheet';
import ErrorMessage from '../../../components/general/ErrorMessage';
import {error} from '../../../lib/api/REST';


const validationSchema = Yup.object().shape({
  nameOfClone: Yup.string()
    .test(
      'trim-start-end',
      'Name cannot start or end with spaces',
      value => value && value.trim() === value,
    )
    .min(1, 'Name cannot be empty')
    .max(20, 'Name cannot exceed 20 characters')
    .required('Name is required'),

  cloneDescription: Yup.string()
    .test(
      'trim-start-end',
      'Description cannot start or end with spaces',
      value => value && value.trim() === value,
    )
    .min(1, 'Description cannot be empty')
    .max(75, 'Description cannot exceed 75 characters')
    .required('Description is required'),
});

const AddCloneScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const refRBSheet = useRef();
  const [loading, setLoading] = useState(false);
  const [isComing, setIsComing] = useState(false);
  const [image, setImage] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);

  const addImage = async () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
      maxWidth: 500,
      maxHeight: 500,
    };

    await ImagePicker.launchImageLibrary(options, response => {
      if (!response.didCancel && !response.error) {
        const imageUri = response.uri || response.assets?.[0]?.uri;
        setImage(imageUri);
        setImageLoading(false);
        refRBSheet.current.close();
      }
    });
  };

  const addCameraImage = async () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
      maxWidth: 500,
      maxHeight: 500,
    };

    await ImagePicker.launchCamera(options, response => {
      if (!response.didCancel && !response.error) {
        const imageUri = response.uri || response.assets?.[0]?.uri;
        setImage(imageUri);
        setImageLoading(false);
        refRBSheet.current.close();
      }
    });
  };

  const removeImage = () => {
    setImage(null);
  };

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const generateRandomId = () => {
    return `id-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  };

  const handleCreateCloneAvatar = () => {
    setImage(images.monicaPortrait);
    setImageLoading(false);
  };

  const createClone = values => {
    const newClone = {
      id: generateRandomId(),
      name: values.nameOfClone,
      description: values.cloneDescription,
      image: image,
    };
    dispatch(addClone(newClone));
    navigation.goBack();
  };
  console.log(error());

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
            {!imageLoading ? (
              <>
                <Text style={styles.headerText}>{'CREATE YOUR CLONE'}</Text>
                <Formik
                  initialValues={{
                    nameOfClone: '',
                    cloneDescription: '',
                  }}
                  validationSchema={validationSchema}
                  onSubmit={values => {
                    createClone(values);
                  }}>
                  {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    errors,
                    touched,
                  }) => (
                    <>
                      <View style={styles.imageContainer}>
                        <TouchableOpacity onPress={() => setImageLoading(true)}>
                          {image ? (
                            <Image
                              source={
                                typeof image === 'string' ? {uri: image} : image
                              }
                              style={styles.image}
                              resizeMode="contain"
                            />
                          ) : (
                            <NoImageCloneIcon />
                          )}
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.descriptionText}>
                        {
                          'Create your digital Aphid Clone to work on your behalf.'
                        }
                      </Text>

                      <View style={{width: '100%'}}>
                        <TextField
                          placeholder="Name your clone"
                          placeholderTextColor={colors.gray}
                          onChangeText={handleChange('nameOfClone')}
                          onBlur={handleBlur('nameOfClone')}
                          value={values.nameOfClone}
                          style={{
                            height: 50 * scale,
                            width: '100%',
                            paddingLeft: 20 * scale,
                          }}
                        />
                        {touched.nameOfClone && errors.nameOfClone && (
                          <ErrorMessage error={errors.nameOfClone} />
                        )}
                      </View>

                      {/* Поле ввода описания клона */}
                      <View style={{width: '100%', marginTop: 20}}>
                        <TextField
                          placeholder="Describe your clone"
                          placeholderTextColor={colors.gray}
                          onChangeText={handleChange('cloneDescription')}
                          onBlur={handleBlur('cloneDescription')}
                          value={values.cloneDescription}
                          multiline
                          numberOfLines={2}
                          style={{
                            minHeight: 120,
                            width: '100%',
                            paddingLeft: 20 * scale,
                            paddingTop: 15 * scale,
                          }}
                        />
                        {touched.cloneDescription &&
                          errors.cloneDescription && (
                            <ErrorMessage error={errors.cloneDescription} />
                          )}
                      </View>

                      <TouchableOpacity
                        style={{
                          ...styles.button,
                          backgroundColor:
                            Object.keys(errors).length > 0
                              ? colors.gray
                              : colors.green,
                        }}
                        disabled={Object.keys(errors).length > 0}
                        onPress={handleSubmit}>
                        <Text style={styles.buttonText}>Create</Text>
                      </TouchableOpacity>
                    </>
                  )}
                </Formik>
              </>
            ) : (
              <>
                <Text style={styles.headerText}>{'CREATE AVATAR'}</Text>
                <Text style={styles.descriptionText}>
                  {'Upload Your Picture.'}
                </Text>
                <View style={{width: '100%', alignItems: 'center'}}>
                  <TouchableOpacity onPress={() => setImageLoading(false)}>
                    {image ? (
                      <Image
                        source={
                          typeof image === 'string' ? {uri: image} : image
                        }
                        style={{
                          width: 200,
                          height: 200,
                          borderRadius: 100,
                          marginBottom: 20,
                        }}
                      />
                    ) : (
                      <NoImageCloneIcon />
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      ...styles.createAvatarButton,
                      backgroundColor: colors.purple,
                    }}
                    onPress={() => refRBSheet.current.open()}>
                    <Text style={{...styles.buttonText, color: colors.white}}>
                      {image ? 'Use Selected Image' : 'Regular Image'}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    position: 'relative',
                  }}>
                  <TouchableOpacity
                    style={styles.createAvatarButton}
                    onPress={handleCreateCloneAvatar}>
                    <Text style={styles.buttonText}>Generate AI Avatar</Text>
                  </TouchableOpacity>
                  <View style={styles.proButton}>
                    <Text style={{color: colors.purple}}>Pro</Text>
                  </View>
                </View>
              </>
            )}
          </Content>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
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

export default AddCloneScreen;
