import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
import {
  getAuth,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
} from 'firebase/auth';

import Container from '../../../../components/general/Container';
import Content from '../../../../components/general/Content';
import LoadingOverlay from '../../../../components/LoadingOverlay';
import BackButton from '../../../../components/general/BackButton';
import InputField from '../../../../components/general/InputField';

import routes from '../../../../navigation/routes';
import commonStyles from '../../../../config/CommonStyles';
import styles from './styles';
import auth from "@react-native-firebase/auth";

// const auth = getAuth();

const PasswordScreen = () => {
  const navigation = useNavigation();
  // const user = auth.currentUser;
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState({
    password: '',
    newPassword: '',
    rePassword: '',
    errorPassword: '',
    errorNewPassword: '',
    errorPassMatch: '',
  });
  const credential = value.password;

  // const newPassword = getASecureRandomPassword();
  const handleSubmit = () => {
    if (value.password === '') {
      setValue({...value, errorPassword: 'Password is mandatory'});
    }
    if (value.rePassword !== value.newPassword) {
      setValue({...value, errorPassMatch: "Passwords don't match"});
    }
    // reauthenticate(value.password);
    changePassword(value.password, value.newPassword);

    // reauthenticateWithCredential(user, credential).then(() => {
    //   // User re-authenticated.
    //   console.log('reauth confirm')
    // }).catch((error) => {
    //   // An error ocurred
    //   console.log('Error reauth')
    // });
    // updatePassword(user, value.newPassword).then(() => {
    //   // Update successful.
    //   console.log('Password changed')
    // }).catch((error) => {
    //   console.log('Error pass')
    // });
  };

  const reauthenticate = currentPassword => {
    var user = auth().currentUser;
    var cred = EmailAuthProvider.credential(user.email, currentPassword);
    return user.reauthenticateWithCredential(cred);
  };

  const changePassword = (currentPassword, newPassword) => {
    reauthenticate(currentPassword)(() => {
      var user = auth().currentUser;
      user
        .updatePassword(newPassword)
        .then(() => {
          console.log('Password updated!');
        })
        .catch(error => {
          console.log(error);
        });
    }).catch(error => {
      console.log(error);
    });
  };

  return (
    <Container>
      <BackButton props={navigation} />
      {loading ? (
        <LoadingOverlay />
      ) : (
        <Content style={styles.container}>
          <View style={styles.headerContainer}>
            <Text style={styles.maintxtWhiteHeader}>Password</Text>
          </View>
          <InputField
            style={styles.inputField}
            autoCapitalize="none"
            name="password"
            placeholder="Current Password"
            placeholderTextColor="white"
            secureTextEntry={true}
            value={value.password}
            error={value.errorPassword}
            onChangeText={text =>
              setValue({...value, password: text, errorPassword: ''})
            }
          />
          <InputField
            style={styles.inputField}
            autoCapitalize="none"
            name="nPassword"
            placeholder="New Password"
            placeholderTextColor="white"
            secureTextEntry={true}
            value={value.newPassword}
            error={value.errorNewPassword}
            onChangeText={text =>
              setValue({...value, newPassword: text, errorNewPassword: ''})
            }
          />
          <InputField
            style={styles.inputField}
            autoCapitalize="none"
            keyboardType={'default'}
            name="rPassword"
            placeholder="Re-enter Password"
            placeholderTextColor="white"
            secureTextEntry={true}
            value={value.rePassword}
            error={value.errorPassMatch}
            onChangeText={text =>
              setValue({...value, rePassword: text, errorPassMatch: ''})
            }
          />
          <View style={styles.socalContainer}>
            <TouchableOpacity style={styles.changeBtn} onPress={handleSubmit}>
              <Text style={styles.signInBtnText}>Change Password</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.alertText}>
            If you login with Google, Facebook,{'\n'} or Apple, you must change
            your
            {'\n'}
            password on their website
          </Text>
        </Content>
      )}
    </Container>
  );
};

export default PasswordScreen;
