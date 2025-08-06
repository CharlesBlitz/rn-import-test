import React, {useState} from 'react';
import {Text, Linking, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../../components/general/Container';
import LoadingOverlay from '../../../../components/LoadingOverlay';
import ComingModal from '../../../../components/general/ComingModal';
import SettingsButton from '../../../../components/settings/SettingsButton';
import BackButton from '../../../../components/general/BackButton';
import routes from '../../../../navigation/routes';
import commonStyles from '../../../../config/CommonStyles';
import styles from './styles';

const AboutScreen = () => {
  const navigation = useNavigation();

  const [isComing, setIsComing] = useState(false);

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const gotoPage = route => {
    navigation.navigate(route);
  };

  const [loading, setLoading] = useState(false);

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <View style={commonStyles.container2}>
            <Text style={commonStyles.maintxtWhiteHeader}>About</Text>
            <SettingsButton
              props={{
                text: 'Learn More',
                action: () => Linking.openURL('https://www.aphid.com/company'),
              }}
            />
            {/* <SettingsButton
              props={{
                text: 'About aBion',
                action: () => gotoPage(routes.ABOUTABION)
              }}
            /> */}
            <Text style={styles.boldText}>
              Aphid
              <Text style={styles.text}>
                {' '}
                is a disruptive technology company and ecosystem that
                specializes in internet-related services and products utilizing
                Artifical Intelligence and Blockchain technologies.
              </Text>
            </Text>
          </View>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};
export default AboutScreen;
