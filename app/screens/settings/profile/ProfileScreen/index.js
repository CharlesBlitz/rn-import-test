import React, { useState, useCallback } from 'react';
import {
  Image,
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useNavigation } from '@react-navigation/core';
import { useSelector, useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';

import BackButton from '../../../../components/general/BackButton';
import Container from '../../../../components/general/Container';
import Content from '../../../../components/general/Content';
import Button from '../../../../components/general/Button';
import LoadingOverlay from '../../../../components/LoadingOverlay';
import ComingModal from '../../../../components/general/ComingModal';
import UploadImage from '../../../../components/general/UploadImage';
import ProfileField from '../../../../components/general/ProfileField';

import images from '../../../../config/images';
import styles from './styles';
import { editUser } from '../../../../lib/thunk/authThunk';

const MemoizedUploadImage = React.memo(UploadImage);
const MemoizedBackButton = React.memo(BackButton);
const MemoizedComingModal = React.memo(ComingModal);

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [isComing, setIsComing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('profile');
  const dispatch = useDispatch();

  const user = useSelector((state) => state.userAuth.user);
  const loadingInProgress = useSelector(
    (state) => state.userAuth.authLoading,
  );

  const validationSchema = Yup.object().shape({
    full_name: Yup.string().required('Full name is required'),
    company_name: Yup.string().required('Company name is required'),
  });

  const formik = useFormik({
    initialValues: {
      full_name: user?.full_name || '',
      company_name: user?.company_name || '',
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: useCallback((values) => {
      const data = {
        full_name: values.full_name,
        company_name: values.company_name,
      };
      dispatch(editUser({ data, userid: user?.id }));
      switchViews('profile');
    }, [user?.id, dispatch]),
  });

  const toggleIsComing = useCallback(() => {
    setIsComing((prev) => !prev);
  }, []);

  const switchViews = useCallback((viewName) => {
    setView(viewName);
  }, []);

  const cancelEdit = useCallback(() => {
    formik.resetForm();
    switchViews('profile');
  }, [formik, switchViews]);

  const showProfileView = useCallback(() => (
    <>
      <View style={styles.userInfoContainer}>
        <View style={styles.profileHeaderContainer}>
          <MemoizedUploadImage />
          <TouchableOpacity
            style={styles.editBtnContainer}
            onPress={() => switchViews('edit')}
          >
            <Text style={styles.editButton}>Edit</Text>
          </TouchableOpacity>
          <Image
            source={images.aphidIDLogo}
            style={styles.fingerprintIco}
            resizeMode="contain"
          />
        </View>
        <View style={styles.profileContent}>
          <Text style={styles.userName}>{user?.full_name}</Text>
          <Text style={styles.userInfo}>Aphid ID: @{user?.username}</Text>
          <Text style={styles.userInfo}>Company: {user?.company_name}</Text>
        </View>
      </View>
    </>
  ), [user, switchViews]);

  const showEditView = useCallback(() => (
    <>
      <View style={styles.userInfoContainer}>
        <View style={styles.profileHeaderContainer}>
          <MemoizedUploadImage />
          <TouchableOpacity
            style={styles.editBtnContainer}
            onPress={cancelEdit}
          >
            <Text style={styles.editButton}>Cancel</Text>
          </TouchableOpacity>
          <Image
            source={images.aphidIDLogo}
            style={styles.fingerprintIco}
            resizeMode="contain"
          />
        </View>
        {/*<View style={styles.profileContent}>*/}
        {/*  <Text style={styles.userName}>{formik.values.full_name}</Text>*/}
        {/*  <Text style={styles.userInfo}>Company: {formik.values.company_name}</Text>*/}
        {/*</View>*/}
        <Content style={styles.editContent}>
          <KeyboardAvoidingView
            keyboardVerticalOffset={Platform.OS === 'ios' ? -94 : 0}
            behavior={Platform.OS === 'ios' ? 'position' : 'height'}
          >
            <ProfileField
              style={styles.nameField}
              autoCapitalize="words"
              containerStyle={styles.containerStyle}
              name="full_name"
              defaultValue={formik.values.full_name}
              placeholder="Full Name"
              placeholderTextColor="white"
              onChangeText={formik.handleChange('full_name')}
              error={formik.errors.full_name}
            />

            <ProfileField
              style={styles.nameField}
              autoCapitalize="words"
              name="company_name"
              defaultValue={formik.values.company_name}
              containerStyle={styles.containerStyle}
              placeholder="Company Name"
              placeholderTextColor="white"
              onChangeText={formik.handleChange('company_name')}
              error={formik.errors.company_name}
            />

            <Button
              title="Save"
              onPress={formik.handleSubmit}
              commonStyles={{ width: "60%", alignSelf: "center", marginTop: 30 }}
              loading={loadingInProgress}
              disabled={!formik.isValid || !formik.dirty || loadingInProgress}
            />
          </KeyboardAvoidingView>
        </Content>
      </View>
    </>
  ), [formik, cancelEdit]);

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <View style={styles.bgImageWrapper}>
            <MemoizedBackButton props={navigation} />
          </View>
          <Content style={styles.content}>
            <View>{view === 'edit' ? showEditView() : showProfileView()}</View>
          </Content>
        </>
      )}
      <MemoizedComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default ProfileScreen;
