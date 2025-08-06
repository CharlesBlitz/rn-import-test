import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/core';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';

import Container from '../../../../components/general/Container';
import Content from '../../../../components/general/Content';
import BackButton from '../../../../components/general/BackButton';
import LoadingOverlay from '../../../../components/LoadingOverlay';
import InputField from '../../../../components/general/InputField';
import Button from '../../../../components/general/Button';
import EmailModal from '../../../../components/general/EmailModal';

import routes from '../../../../navigation/routes';
import commonStyles from '../../../../config/CommonStyles';
import styles from './styles';


const PasswordScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [value, setValue] = useState({
    email: '',
    errorEmail: '',
  });

  const toggleEmailSent = () => {
    setEmailSent(!emailSent);
  };

  const forgotPassword = email => {
    console.log('Reset email sent to ' + email);
    // sendPasswordResetEmail(auth, email, null)
    //   .then(() => {
    //     toggleEmailSent();
    //     // alert("Reset email sent to " + email);
    //   })
    //   .catch(function (e) {
    //     console.log(e);
    //   });
  };

  const handleSubmit = () => {
    if (value.email === '') {
      setValue({
        ...value,
        errorEmail: 'Please enter the email associated with your account',
      });
      return;
    }
    forgotPassword(value.email);
  };

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <Content style={styles.container}>
            <Text style={styles.title}>Reset Password</Text>
            <InputField
              style={styles.inputField}
              autoCapitalize="none"
              name="email"
              placeholder="Email Address"
              placeholderTextColor="white"
              value={value.email}
              error={value.errorEmail}
              onChangeText={text =>
                setValue({...value, email: text, errorEmail: ''})
              }
            />
            <View style={styles.submitBtnContainer}>
              <Button
                title="Send"
                onPress={handleSubmit}
                style={styles.submitBtn}
              />
            </View>
            <Text style={styles.alertText}>
              If you login with Google, Facebook,{'\n'} or Apple, you must reset
              your
              {'\n'}
              password on their website
            </Text>
          </Content>
        </>
      )}
      <EmailModal isVisable={emailSent} close={toggleEmailSent} />
    </Container>
  );
};

export default PasswordScreen;
