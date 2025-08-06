import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, BackHandler} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';

import {initialText, termsText, privacyText} from '../../../config/constants';
import routes from '../../../navigation/routes';
import {storeDataStorage} from '../../../utils/functions';

import colors from '../../../config/colors';
import styles from './styles';
import commonStyles from '../../../config/CommonStyles';

const TermsAndServicesScreen = () => {
  const navigation = useNavigation();
  const [headerText, setHeaderText] = useState('Terms & Conditions');
  const [bodyText, setBodyText] = useState(initialText);
  const [backBtn, setBackBtn] = useState(false);
  const [checkTerm, setCheckTerm] = useState(false);
  const [checkPrivacy, setCheckPrivacy] = useState(false);

  const handleBackButtonClick = () => {
    if (backBtn) {
      setHeaderText('Terms and Conditions');
      setBodyText(initialText);
      setBackBtn(false);
    } else {
      navigation.goBack(null);
    }
    return true;
  };

  const openTerms = () => {
    setHeaderText('Terms of Use');
    setBodyText(termsText);
    setCheckTerm(true);
    setBackBtn(true);
  };

  const openPrivacy = () => {
    setHeaderText('Privacy Policy');
    setBodyText(privacyText);
    setCheckPrivacy(true);
    setBackBtn(true);
  };

  const onBack = () => {
    setHeaderText('Terms and Conditions');
    setBodyText(initialText);
    setBackBtn(false);
  };

  const onAgree = () => {
    if (checkTerm && !checkPrivacy) {
      openPrivacy();
      return;
    }
    if (checkPrivacy && !checkTerm) {
      openTerms();
      return;
    }

    storeDataStorage('acceptedTerms', true).then(() => {
      navigation.navigate(routes.SIGNUP);
    });
  };

  const onCancel = () => {
    storeDataStorage('acceptedTerms', false).then(() => {
      navigation.goBack();
    });
  };

  const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
    const paddingToBottom = 20;
    return (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    );
  };

  const enableAgree = () => {
    if (headerText === 'Terms of Use') {
      setCheckTerm(true);
    }
    if (headerText === 'Privacy Policy') {
      setCheckPrivacy(true);
    }
  };

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener(
        'hardwareBackPress',
        handleBackButtonClick,
      );
    };
  }, []);
  return (
    <Container>
      {backBtn ? (
        <BackButton props={navigation} action={onBack} />
      ) : (
        <View style={styles.backbtn} />
      )}
      <Text style={[commonStyles.maintxtHeader, styles.headerText]}>
        {headerText}
      </Text>
      <Content
        style={styles.scrollContainer}
        onScroll={({nativeEvent}) => {
          if (isCloseToBottom(nativeEvent)) {
            enableAgree();
          }
        }}
        scrollEventThrottle={400}>
        <Text style={styles.textBody}>{bodyText}</Text>
      </Content>
      <View style={styles.bottomOptions}>
        {!backBtn && (
          <View style={styles.termOptionsContainer}>
            <TouchableOpacity onPress={openTerms} style={styles.viewBody}>
              <Text style={styles.txtBody2}>A. Terms of Use</Text>
              <Ionicons name="chevron-forward" size={25} color="white" />
            </TouchableOpacity>
            <TouchableOpacity onPress={openPrivacy} style={styles.viewBody}>
              <Text style={styles.txtBody2}>B. Privacy Policy</Text>
              <Ionicons name="chevron-forward" size={25} color="white" />
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.cancelagreecontainer}>
          <TouchableOpacity onPress={onCancel}>
            <Text style={styles.canceltxt}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onAgree}
          >
            <View
              style={styles.agreecontainer}
              opacity={
                checkTerm && headerText == 'Terms of Use'
                  ? 1
                  : checkPrivacy && headerText == 'Privacy Policy'
                  ? 1
                  : 0.4
              }>
              <Text style={styles.agreetxt}>Agree</Text>
              <Ionicons name="chevron-forward" size={25} color={colors.green} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Container>
  );
};

export default TermsAndServicesScreen;
