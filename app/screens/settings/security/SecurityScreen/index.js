import React from 'react';
import {Text} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../../components/general/Container';
import Content from '../../../../components/general/Content';
import BackButton from '../../../../components/general/BackButton';
import SettingsButton from '../../../../components/settings/SettingsButton';
import routes from '../../../../navigation/routes';
import commonStyles from '../../../../config/CommonStyles';
import styles from './styles';

const SecurityScreen = () => {
  const navigation = useNavigation();

  const gotoPage = route => {
    navigation.navigate(route);
  };

  return (
    <Container>
      <BackButton props={navigation} />
      <Content style={commonStyles.container2}>
        <Text style={commonStyles.maintxtWhiteHeader}>Security</Text>
        <SettingsButton
          props={{
            text: 'Password',
            action: () => gotoPage(routes.PASSWORD),
          }}
        />
        {/* <SettingsButton
          props={{
            text: 'Log In Activity',
            action: () => gotoPage(routes.LOGINACTIVITY)
          }}
        />
        <SettingsButton
          props={{
            text: 'Two-Factor Authentication',
            action: () => gotoPage(routes.TWOFACTOR)
          }}
        /> */}
        {/* <SettingsButton
          props={{
            text: 'Biometrics'
            // action:
          }}
        /> */}
      </Content>
    </Container>
  );
};
export default SecurityScreen;
