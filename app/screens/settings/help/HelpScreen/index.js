import React, {useState} from 'react';
import {Text, Linking} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../../components/general/Container';
import LoadingOverlay from '../../../../components/LoadingOverlay';
import Content from '../../../../components/general/Content';
import ComingModal from '../../../../components/general/ComingModal';
import SettingsButton from '../../../../components/settings/SettingsButton';
import BackButton from '../../../../components/general/BackButton';
import commonStyles from '../../../../config/CommonStyles';
import styles from './styles';
import routes from '../../../../navigation/routes';

const HelpScreen = () => {
  const navigation = useNavigation();

  const [isComing, setIsComing] = useState(false);

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const [loading, setLoading] = useState(false);

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <Content style={commonStyles.container2}>
            <Text style={commonStyles.maintxtWhiteHeader}>Help</Text>
            <SettingsButton
              props={{
                text: 'Help Center',
                action: () => Linking.openURL('https://www.aphid.com/contact'),
              }}
            />
            <SettingsButton
              props={{
                text: 'Delete Account',
                action: () => navigation.navigate(routes.DeleteAccount),
              }}
            />
            <Text
              style={styles.link}
              onPress={() => Linking.openURL('mailto:support@aphid.io')}>
              support@aphid.io
            </Text>
          </Content>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};
export default HelpScreen;
