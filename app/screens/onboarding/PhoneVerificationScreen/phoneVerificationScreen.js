import React, {useState, useContext} from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../components/general/Container';
import BackButton from '../../../components/general/BackButton';
import images from '../../../config/images';
import routes from '../../../navigation/routes';
import styles from './styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Button from '../../../components/general/Button';
import InputField from '../../../components/general/InputField';
import {linkNumber} from '../../../components/LinkPhoneNumber';
import auth from '@react-native-firebase/auth';
import {CountryPicker} from 'react-native-country-codes-picker';
import colors from '../../../config/colors';
const PhoneVerificationScreen = props => {
  const navigation = useNavigation();
  const [isComing, setIsComing] = useState(false);
  const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState('');
  const [focus, setFocus] = useState(false);
  const [value, setValue] = useState({
    phoneNumber: '',
    errorPhoneNumber: '',
  });
  const toggleIsComing = () => {
    setIsComing(!isComing);
  };
  const redirectedFrom = props.route.params?.redirectedFrom;
  const goBack = () => {
    if (redirectedFrom === 'Signup') {
      auth()
        .currentUser.delete()
        .then(res => console.log(res));
      navigation.goBack();
    } else {
      navigation.goBack();
    }
  };
  const formatPhoneNumber = phoneNumberString => {
    let cleaned = ('' + phoneNumberString).replace(/\D/g, '');
    let match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      let intlCode = '+1';
      return [intlCode, match[2], match[3], match[4]].join('');
    }
    return null;
  };

  return (
    <Container>
      <ScrollView>
        {/* <BackButton props={navigation} /> */}
        <TouchableOpacity
          style={styles.btnTouchableContainer}
          onPress={() => goBack()}>
          <Ionicons name="chevron-back" size={32} color="white" />
        </TouchableOpacity>
        <View style={[styles.container, {marginBottom: '5%'}]}>
          <Image
            source={images.phoneVerifyIco}
            style={styles.phoneNumberImage}
          />
          <Text style={styles.title}>Phone Verification</Text>
          <Text style={styles.alertText}>
            We will send a verification code to this number
          </Text>
          <View style={styles.enterInputContainer}>
            <View style={[styles.codePicker]}>
              <TouchableOpacity
                onPress={() => {
                  setFocus(true);
                  setShow(true);
                }}
                style={{
                  width: '100%',
                }}>
                <Text
                  style={[
                    styles.codePickerText,
                    focus && {borderColor: colors.green},
                  ]}>
                  {countryCode}
                </Text>
              </TouchableOpacity>
              <CountryPicker
                show={show}
                pickerButtonOnPress={item => {
                  setCountryCode(item.dial_code);
                  setShow(false);
                }}
              />
              <Text style={styles.labelStyle}>Country Code</Text>
            </View>
            <InputField
              style={styles.enterNumberInputField}
              autoCapitalize="none"
              name="userName"
              placeholder="Enter mobile number"
              placeholderTextColor="white"
              gradient={false}
              value={value.first}
              error={value.errorPhoneNumber}
              onChangeText={text =>
                setValue({...value, phoneNumber: text, errorPhoneNumber: ''})
              }
              keyboardType="phone-pad"
            />
          </View>
        </View>
        <View style={{width: '50%', alignSelf: 'center'}}>
          <Button
            title="Continue"
            onPress={async () => {
              var phoneRe =
                /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im;
              if (value.phoneNumber == '') {
                setValue({
                  ...value,
                  errorPhoneNumber: 'Phone number is mandatory',
                });
              }
              // else if (phoneRe.test(value.phoneNumber) == false) {
              //   setValue({
              //     ...value,
              //     errorPhoneNumber: 'Phone number is not valid',
              //   });
              //   return;
              // }
              else {
                let formatPhone = formatPhoneNumber(value.phoneNumber);
                await linkNumber(countryCode + value.phoneNumber, navigation);
              }
            }}
            disabled={
              value.phoneNumber === '' ||
              value.errorPhoneNumber !== '' ||
              countryCode === ''
            }
          />
        </View>
      </ScrollView>
    </Container>
  );
};

export default PhoneVerificationScreen;
