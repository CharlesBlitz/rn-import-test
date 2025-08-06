import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';

import {EULAText} from '../../../config/constants';
import {getDataStorage, storeDataStorage} from '../../../utils/functions';
import routes from '../../../navigation/routes';
import colors from '../../../config/colors';
import commonStyles from '../../../config/CommonStyles';

import styles from './styles';

const EULAScreen = () => {
  const navigation = useNavigation();
  const [isAgree, setIsAgree] = useState(false);

  const onAgree = () => {
    storeDataStorage('acceptedEula', true).then(async () => {
      const acceptedTerms = await getDataStorage('acceptedTerms');
      if (acceptedTerms) {
        navigation.navigate(routes.SIGNUP);
      } else {
        navigation.navigate(routes.TERMS);
      }
    });
  };

  const onCancel = () => {
    storeDataStorage('acceptedEula', false).then(async () => {
      navigation.navigate(routes.ONBOARDING);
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
    setIsAgree(true);
  };

  return (
    <Container>
      <Text style={[commonStyles.maintxtHeader, styles.headerText]}>EULA</Text>
      <Content
        style={styles.scrollContainer}
        onScroll={({nativeEvent}) => {
          if (isCloseToBottom(nativeEvent)) {
            enableAgree();
          }
        }}
        scrollEventThrottle={400}>
        <Text style={styles.textBody}>{EULAText}</Text>
      </Content>
      <View style={styles.bottomOptions}>
        <View style={styles.cancelAgreeContainer}>
          <TouchableOpacity onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onAgree}>
            <View style={styles.agreeContainer} opacity={1}>
              <Text style={styles.agreeText}>Agree</Text>
              <Ionicons name="chevron-forward" size={27} color={colors.green} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Container>
  );
};

export default EULAScreen;
