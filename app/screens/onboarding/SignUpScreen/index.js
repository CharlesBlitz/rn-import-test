import React, {useState} from 'react';
import {View, ScrollView, Text, TouchableOpacity, Platform} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useToast} from 'react-native-toast-notifications';
import useProfile from '../../../utils/hooks/useProfile';
import {useAuthentication} from '../../../utils/hooks/useAuthentication';
import Container from '../../../components/general/Container';
import LoadingOverlay from '../../../components/LoadingOverlay';
import InputField from '../../../components/general/InputField';
import GoogleSVG from '../../../assets/icons/googleIco';
import AphidLogoSVG from '../../../assets/icons/aphIDLogo';
import routes from '../../../navigation/routes';
import styles from './styles';
import commonStyles from '../../../config/CommonStyles';
import {setDashboard} from '../../../utils/hooks/setDashboard';
import InfoSVG from '../../../assets/icons/infoIco';
import {Formik, useFormik} from 'formik';
import * as Yup from 'yup';
import auth from '@react-native-firebase/auth';

const SignUpScreen = ({navigation}) => {
  // const loginWithFacebook = useFacebookAuthentication();
  const {addProfile, validUsername} = useProfile();

  const toast = useToast();

  const [loading, setLoading] = useState(false);

  const {values, errors, touched, handleChange, handleBlur, handleSubmit} =
    useFormik({
      initialValues: {
        username: '',
        email: '',
        name: '',
        password: '',
        rePassword: '',
      },
      validationSchema: Yup.object().shape({
        username: Yup.string()
          .min(3, 'Username must be at least 3 characters')
          .matches(
            /^[a-zA-Z0-9_ ]+$/,
            'Special characters not allowed except _',
          )
          .required('Username is mandatory'),
        email: Yup.string()
          .email('Please enter a valid email')
          .required('Email is mandatory'),
        name: Yup.string().required('Name is mandatory'),
        password: Yup.string()
          .min(8, 'Password must be at least 8 characters')
          .required('Password is mandatory'),
        rePassword: Yup.string()
          .oneOf([Yup.ref('password'), null], 'Passwords must match')
          .required('Confirm Password is mandatory'),
      }),
      onSubmit: async () => {
        try {
          setLoading(true);
          const result = await auth().createUserWithEmailAndPassword(
            values.email,
            values.password,
          );
          await setDashboard(result.user.uid);
          await addProfile({
            uid: result.user.uid,
            username: values.username.toLowerCase(),
            profile_name: values.username,
            email: values.email,
            name: values.name,
            role: 'Controller',
            description: '',
          });
          setLoading(false);
          navigation.navigate(routes.PhoneVerification, {
            redirectedFrom: 'Signup',
          });
        } catch (error) {
          setLoading(false);
          switch (error.code) {
            case 'auth/email-already-in-use':
              errors.email =
                'An account with this email address already exists';
              break;
            case 'auth/invalid-email':
              errors.email = 'Please format as an email address';
              break;
            default:
              break;
          }
        }
      },
    });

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
        }
      })
      .catch(error => {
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

  const formatPhoneNumber = phoneNumberString => {
    var cleaned = ('' + phoneNumberString).replace(/\D/g, '');
    var match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      var intlCode = '+1';
      return [intlCode, match[2], match[3], match[4]].join('');
    }
    return null;
  };
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <ScrollView style={styles.container}>
          <View style={styles.headerContainer}>
            <Text style={styles.title}>Create Your Aphid ID</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate(routes.WHYAPHID2)}>
              <InfoSVG style={styles.info} />
            </TouchableOpacity>
            <Text style={styles.subtitle}>(Recommended)</Text>
          </View>
          <>
            <InputField
              style={styles.inputField}
              name="username"
              autoCapitalize="none"
              placeholder="Username"
              placeholderTextColor="white"
              value={values.username}
              onChangeText={handleChange('username')}
              onBlur={handleBlur}
              error={errors.username}
            />
            <InputField
              style={styles.inputField}
              name="email"
              placeholder="Email Address"
              placeholderTextColor="white"
              keyboardType="email-address"
              value={values.email}
              onChangeText={handleChange('email')}
              autoCapitalize="none"
              onBlur={handleBlur}
              error={errors.email}
            />
            <InputField
              style={styles.inputField}
              name="name"
              placeholder="Full Name"
              autoCapitalize="words"
              placeholderTextColor="white"
              value={values.name}
              onChangeText={handleChange('name')}
              onBlur={handleBlur}
              error={errors.name}
            />
            <InputField
              style={styles.inputField}
              name="password"
              placeholder="Password"
              autoCapitalize="none"
              placeholderTextColor="white"
              secureTextEntry
              value={values.password}
              onChangeText={handleChange('password')}
              onBlur={handleBlur}
              error={errors.password}
            />
            <InputField
              style={styles.inputField}
              name="rePassword"
              placeholder="Confirm Password"
              autoCapitalize="none"
              placeholderTextColor="white"
              secureTextEntry
              value={values.rePassword}
              onChangeText={handleChange('rePassword')}
              onBlur={handleBlur}
              error={errors.rePassword}
            />
            {/*{isSubmitting ? (*/}
            {/*  <LoadingOverlay />*/}
            {/*) : (*/}
            {/*  <TouchableOpacity onPress={handleSubmit}>*/}
            {/*    <Text>Sign Up</Text>*/}
            {/*  </TouchableOpacity>*/}
            {/*)}*/}
          </>

          <View style={styles.socalContainer}>
            {/* <Button title="Create aphID" onPress={signUp} loading={loading} /> */}

            <TouchableOpacity
              style={styles.signUpBtn}
              onPress={handleSubmit}
              disabled={loading || Object.keys(errors).length > 0}>
              <View style={styles.signUpBtnIcon}>
                <AphidLogoSVG
                  width={styles.signUpBtnIcon.width}
                  height={styles.signUpBtnIcon.height}
                />
              </View>
              <Text style={styles.signUpBtnText}>Create </Text>
              <Text style={styles.signUpBtnTextPurple}>Aphid ID</Text>
            </TouchableOpacity>
            <View style={styles.socalBtns}>
              <Text style={commonStyles.orText}>or</Text>
              <View style={styles.socalBtnContainer}>
                <TouchableOpacity
                  style={[commonStyles.loginBtn, commonStyles.google]}
                  onPress={handleGoogleSignIn}>
                  <View
                    style={[commonStyles.googleIcon, styles.signUpBtnSize2]}>
                    <GoogleSVG />
                  </View>
                  <Text
                    style={[
                      commonStyles.LoginBtnText,
                      commonStyles.googleText,
                      styles.signUpTextContainer,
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
                    style={styles.signUpBtnSize}
                  />
                  <Text
                    style={[
                      commonStyles.LoginBtnText,
                      commonStyles.appleText,
                      styles.signUpTextContainer,
                    ]}>
                    Sign In with Apple
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.socalBtnContainer}>
              <TouchableOpacity
                style={[commonStyles.loginBtn, commonStyles.facebook]}
                onPress={handleFacebookSignIn}>
                <Ionicons
                  name="logo-facebook"
                  size={20}
                  color="white"
                  style={styles.signUpBtnSize}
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
            </View>
          </View>
        </ScrollView>
      )}
      <View style={styles.bottomTextContainer}>
        <Text style={commonStyles.bottomText}>Already have an account?</Text>
        <Text
          style={commonStyles.linkBlueText}
          onPress={() => navigation.navigate(routes.SIGNIN)}>
          Log In Now!
        </Text>
      </View>
    </Container>
  );
};

export default SignUpScreen;
