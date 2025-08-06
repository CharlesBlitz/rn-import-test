import React, {useState, useContext, useEffect} from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  Image,
  Dimensions,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ComingModal from '../../../components/general/ComingModal';
import images from '../../../config/images';
import routes from '../../../navigation/routes';
import styles from './styles';
import Button from '../../../components/general/Button';
import InputField from '../../../components/general/InputField';
import auth from '@react-native-firebase/auth';
import useProfile from '../../../utils/hooks/useProfile';
import {FirestoreAuthContext} from '../../../contexts/onChangedAuth';
import ErrorMessage from '../../../components/general/ErrorMessage';
import {
  storeDataStorage,
  removeMultipleStoreDataStorage,
} from '../../../utils/functions';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import commonStyles, {scale} from '../../../config/CommonStyles';
import TextField from '../../../components/general/TextField';
import {deleteUser} from 'firebase/auth';

const {width, height} = Dimensions.get('window');

const PhoneConfirmScreen = props => {
  const navigation = useNavigation();
  const [isComing, setIsComing] = useState(false);
  const [loading, setLoading] = useState(false);
  const {currentUser, setCurrentUser} = useContext(FirestoreAuthContext);
  const {addProfile, validUsername, getProfile} = useProfile();
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCount, setResendCount] = useState(0);
  const [errorOTP, setErrorOTP] = useState('');

  const {updateUserProfile} = useProfile();
  const CELL_COUNT = 6;
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [prps, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const checkVerification = async () => {
    if (value.length !== CELL_COUNT) {
      setErrorOTP('Please write correct OTP');
    } else {
      try {
        setLoading(true);
        const credential = auth.PhoneAuthProvider.credential(
          props.route.params.verificationId,
          value,
        );

        const result = await auth().currentUser.linkWithCredential(credential);
        const profile = await getProfile(auth().currentUser.uid);
        if (profile) {
          navigation.navigate(routes.ReActivateAccount);
        }

        const keys = [
          'dashboardChange',
          'activityBottom',
          'activityTop',
          'managerHome',
          'managerClone',
          'apteraBottom',
          'apteraParameters',
          'pluginBottom',
        ];
        await removeMultipleStoreDataStorage(keys);
        setCurrentUser({
          phoneNumber: props.route.params.phoneNumber,
        });
        await updateUserProfile({phoneNumber: props.route.params.phoneNumber});
        await storeDataStorage('auth', true);

        await auth().currentUser.unlink(auth.PhoneAuthProvider.PROVIDER_ID);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        switch (err.code) {
          case 'auth/invalid-verification-code':
            // setValue({
            //   ...value,
            //   errorOTP: 'Please write a correct one-time password',
            // });
            setValue('');
            setErrorOTP('Please write a correct one-time password');

          default:
            break;
        }
      }
    }
  };
  const resendVerificationCode = async () => {
    try {
      setResendLoading(true);
      let verificationId;
      await auth()
        .verifyPhoneNumber(props.route.params.phoneNumber)
        .then(function (confirmationResult) {
          console.log(confirmationResult);
          verificationId = confirmationResult.verificationId;
        })
        .catch(function (error) {
          console.log(error);
          const currentUser = auth().currentUser;
          if (currentUser) {
            currentUser.delete();
            // navigation.navigate(routes.SIGNUP);
          }
        });
      if (verificationId) {
        props.route.params.verificationId = verificationId;
        setResendCount(resendCount + 1);
      }
      setResendLoading(false);
    } catch (err) {
      setResendLoading(false);
      switch (err.code) {
        case 'auth/invalid-verification-code':
          setValue('');
          setErrorOTP('Please write a correct one-time password');

        default:
          break;
      }
      console.error('Failed to resend verification code:', err);
    }
  };

  const cancelAuth = async () => {
    await auth().currentUser.delete();
    navigation.goBack();
  };

  const formatPhone = (value, previousValue) => {
    if (!value) {
      return value;
    }
    const currentValue = value.replace(/[^\d]/g, '');
    const cvLength = currentValue.length;

    if (!previousValue || value.length > previousValue.length) {
      if (cvLength < 4) {
        return currentValue;
      }
      if (cvLength < 7) {
        return `(${currentValue.slice(0, 3)}) ${currentValue.slice(3)}`;
      }
      return `+${currentValue.slice(0, 1)} (${currentValue.slice(
        1,
        4,
      )}) ${currentValue.slice(4, 7)}-${currentValue.slice(7, 11)}`;
    }
  };

  return (
    <Container>
      <View style={styles.back}>
        <BackButton props={navigation} action={() => cancelAuth()} />
      </View>
      <Content style={styles.verificationContainer}>
        <KeyboardAvoidingView
          style={{flex: 1}}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <Image
            source={images.phoneVerifyIco}
            style={{width: 94, height: 180, alignSelf: 'center'}}
          />
          <View style={styles.forgotBtn}>
            <Text style={styles.title}>Phone Verification</Text>
          </View>

          <Text style={styles.alertText}>
            Enter the verification code sent to
          </Text>

          <Text style={styles.phoneText}>
            {formatPhone(props.route.params.phoneNumber)}
          </Text>

          <TouchableOpacity style={{alignSelf: 'center'}}>
            <Text
              style={commonStyles.linkBlueText}
              onPress={() => resendVerificationCode()}>
              Resend code
            </Text>
          </TouchableOpacity>

          <TouchableWithoutFeedback
            onPress={Keyboard.dismiss}
            accessible={false}>
            <View style={styles.verificationInputContainer}>
              <CodeField
                ref={ref}
                {...prps}
                value={value}
                onChangeText={setValue}
                cellCount={CELL_COUNT}
                rootStyle={styles.codeFieldRoot}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                autoComplete={Platform.select({
                  android: 'sms-otp',
                  default: 'one-time-code',
                })}
                renderCell={({index, symbol, isFocused}) => (
                  <View
                    onLayout={getCellOnLayoutHandler(index)}
                    key={index}
                    style={[styles.cellRoot, isFocused && styles.focusCell]}>
                    <TextField
                      key={index}
                      style={[styles.cellText]}
                      autoCapitalize="none"
                      name="userName"
                      keyboardType="numeric"
                      placeholderTextColor="white"
                      maxLength={1}
                      onLayout={getCellOnLayoutHandler(index)}>
                      {symbol || (isFocused ? <Cursor /> : null)}
                    </TextField>
                  </View>
                )}
              />
            </View>
          </TouchableWithoutFeedback>
          {errorOTP ? <ErrorMessage error={errorOTP} /> : null}
        </KeyboardAvoidingView>
      </Content>

      <View style={{width: '90%', alignSelf: 'center'}}>
        <Button
          title="Continue"
          onPress={checkVerification}
          loading={loading}
        />
      </View>
    </Container>
  );
};

export default PhoneConfirmScreen;
