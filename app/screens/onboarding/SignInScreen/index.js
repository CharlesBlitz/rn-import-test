import React, {useState, useEffect, useContext} from 'react';
import {View, Text, TouchableOpacity, Platform} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useToast} from 'react-native-toast-notifications';
import {useFormik} from 'formik';

import {
  useAuthentication,
  loginWithCredential,
} from '../../../utils/hooks/useAuthentication';
import useAppleAuthentication from '../../../utils/hooks/useAppleAuthentication';
import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import LoadingOverlay from '../../../components/LoadingOverlay';
import InputField from '../../../components/general/InputField';

import GoogleSVG from '../../../assets/icons/googleIco';
import AphidLogoSVG from '../../../assets/icons/aphIDLogo';

import routes from '../../../navigation/routes';
import styles from './styles';
import commonStyles from '../../../config/CommonStyles';
import useProfile from '../../../utils/hooks/useProfile';
import {storeDataStorage} from '../../../utils/functions';
import {FirestoreAuthContext} from '../../../contexts/onChangedAuth';
import auth from '@react-native-firebase/auth';
import {firebaseErrorHandler} from '../../../utils/uiHelpers';
import {CountryPicker} from 'react-native-country-codes-picker';

const SignInScreen = ({navigation}) => {
  const {user} = useAuthentication();
  const {currentUser, setCurrentUser} = useContext(FirestoreAuthContext);
  const {profile, getProfile} = useProfile();
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const {values, errors, touched, handleChange, handleBlur, handleSubmit} =
    useFormik({
      initialValues: {
        email: '',
        password: '',
      },
      onSubmit: () => {
        signIn(values);
      },
      validate: values => {
        const errors = {};

        if (!values.email) {
          errors.email = 'Email is required';
        }

        if (!values.password) {
          errors.password = 'Password is required';
        }

        return errors;
      },
    });
  const signIn = async values => {
    setLoading(true);
    try {
      await auth()
        .signInWithEmailAndPassword(values.email, values.password)
        .then(res => {
          console.log(res.user);
          if (res.user.phoneNumber == null) {
            navigation.navigate(routes.PhoneVerification);
          }
        })
        .catch(err => {
          firebaseErrorHandler(err.code, errors);
        });
      const userId = auth().currentUser.uid;
      getProfile(userId).then(res => {
        if (res == undefined || res == '') {
        } else {
          navigation.navigate(routes.ReActivateAccount);
        }
      });
      await storeDataStorage('auth', true);
      // setCurrentUser({...auth().currentUser, phoneNumber: 'Verified'});
      setCurrentUser({...auth().currentUser});
    } catch (error) {
      firebaseErrorHandler(error.code, errors);
    } finally {
      setLoading(false);
    }
  };

  const {
    signInWithGoogle,
    signInWithApple,
    doAppleLoginWithAndroid,
    signInWithFacebook,
  } = useAuthentication();

  const handleGoogleSignIn = async () => {
    setLoading(true);
    signInWithGoogle()
      .then(res => {
        if (res) {
          setLoading(false);
          // if (res.user.phoneNumber == null) {
          //   navigation.navigate(routes.PhoneVerification);
          // }
          toast.show('Google Sign-In successful', {
            type: 'success',
          });
        }
      })
      .catch(error => {
        toast.show('Google Sign-In failed. Please try again.', {
          type: 'danger',
        });
        setLoading(false);
      });
  };

  const handleAppleSignIn = async () => {
    setLoading(true);
    if (Platform.OS === 'ios') {
      signInWithApple()
        .then(res => {
          if (res) {
            setLoading(false);
            toast.show('Apple Sign-In successful', {
              type: 'success',
            });
          }
        })
        .catch(error => {
          toast.show('Apple Sign-In failed. Please try again.', {
            type: 'danger',
          });
          setLoading(false);
        });
    } else {
      doAppleLoginWithAndroid()
        .then(res => {
          if (res) {
            setLoading(false);
          }
        })
        .catch(error => {
          console.log(error);
          toast.show('Apple Sign-In failed. Please try again.', {
            type: 'danger',
          });
          setLoading(false);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  const handleFacebookSignIn = async () => {
    setLoading(true);
    signInWithFacebook()
      .then(res => {
        if (res) {
          setLoading(false);
          if (res.user.phoneNumber == null) {
            navigation.navigate(routes.PhoneVerification);
          }
        }
      })
      .catch(error => {
        toast.show('Facebook Sign-In failed. Please try again.', {
          type: 'danger',
        });
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <Content style={styles.container}>
          <Text style={styles.title}>Login with Aphid ID</Text>
          <InputField
            style={styles.inputField}
            autoCapitalize="none"
            name="email"
            placeholder="Username or Email Address"
            placeholderTextColor="white"
            value={values.email}
            error={errors.email}
            onChangeText={handleChange('email')}
            onBlur={handleBlur}
          />
          <InputField
            style={styles.inputField}
            autoCapitalize="none"
            keyboardType="default"
            name="password"
            placeholder="Password"
            placeholderTextColor="white"
            value={values.password}
            error={errors.password}
            onChangeText={handleChange('password')}
            onBlur={handleBlur}
            secureTextEntry={true}
          />
          <View style={styles.socalContainer}>
            <TouchableOpacity style={styles.signInBtn} onPress={handleSubmit}>
              <View style={styles.signInBtnIcon}>
                <AphidLogoSVG
                  width={styles.signInBtnIcon.width}
                  height={styles.signInBtnIcon.height}
                />
              </View>
              <Text style={styles.signInBtnText}>Sign In with </Text>
              <Text style={styles.signInBtnTextPurple}>Aphid ID</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate(routes.FORGOT)}>
              <Text style={[commonStyles.linkBlueText, styles.forgotPassBtn]}>
                Forgot Password?
              </Text>
            </TouchableOpacity>
            <View style={styles.socalBtns}>
              <Text style={commonStyles.orText}>or</Text>
              <TouchableOpacity
                style={{
                  ...commonStyles.loginBtn,
                  ...commonStyles.facebook,
                  paddingRight: 10,
                }}
                onPress={handleFacebookSignIn}>
                <Ionicons
                  name="logo-facebook"
                  size={20}
                  color="white"
                  style={{
                    ...styles.signUpBtnSize,
                    marginRight: 10,
                    marginLeft: 10,
                  }}
                />
                <Text
                  style={[
                    commonStyles.LoginBtnText,
                    commonStyles.facebookText,
                    styles.signUpTextContainer,
                  ]}>
                  Sign In with Facebook
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[commonStyles.loginBtn, commonStyles.google]}
                onPress={handleGoogleSignIn}>
                <View style={[commonStyles.googleIcon, styles.signInBtnSize2]}>
                  <GoogleSVG />
                </View>
                <Text
                  style={[
                    commonStyles.LoginBtnText,
                    commonStyles.googleText,
                    styles.signInTextContainer,
                  ]}>
                  Sign In with Google
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[commonStyles.loginBtn, commonStyles.apple]}
                onPress={handleAppleSignIn}>
                <Ionicons
                  name="logo-apple"
                  size={20}
                  color="black"
                  style={styles.signInBtnSize}
                />
                <Text
                  style={[
                    commonStyles.LoginBtnText,
                    commonStyles.appleText,
                    styles.signInTextContainer,
                  ]}>
                  Sign In with Apple
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.bottomTextContainer}>
              <Text style={commonStyles.bottomText}>
                Don't have an account?
              </Text>
              <Text
                style={commonStyles.linkBlueText}
                onPress={() => navigation.navigate(routes.SIGNUP)}>
                Sign Up Now!
              </Text>
            </View>
          </View>
        </Content>
      )}
    </Container>
  );
};

export default SignInScreen;
