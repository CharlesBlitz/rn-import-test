import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useFormik} from 'formik';
import * as Yup from 'yup';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import InputField from '../../../components/general/InputField';
import Button from '../../../components/general/Button';

import styles from './styles';

const validationSchema = Yup.object().shape({
  email: Yup.string().required('Email is required'),
});

const ForgotAphidScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const {handleChange, handleBlur, handleSubmit, values, errors, touched} =
    useFormik({
      validationSchema: validationSchema,
      initialValues: {email: ''},
      onSubmit: () => console.log(values.email),
    });

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <Content style={styles.container}>
            <Text style={styles.title}>Forgot aphID</Text>
            <InputField
              style={styles.inputField}
              autoCapitalize="none"
              name="email"
              placeholder="Enter Email Address or Phone Number"
              placeholderTextColor="white"
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              value={values.email}
              error={errors.email}
              touched={touched.email}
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
    </Container>
  );
};

export default ForgotAphidScreen;
