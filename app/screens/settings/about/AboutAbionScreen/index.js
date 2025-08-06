import React, {useState} from 'react';
import {Text, Linking, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import ABionIcoLgSVG from '../../../../assets/icons/abionIcoLg';
import Container from '../../../../components/general/Container';
import LoadingOverlay from '../../../../components/LoadingOverlay';
import ComingModal from '../../../../components/general/ComingModal';
import BackButton from '../../../../components/general/BackButton';
import commonStyles from '../../../../config/CommonStyles';
import styles from './styles';

const AboutAbionScreen = () => {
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
          <View style={commonStyles.container2}>
            <Text style={commonStyles.maintxtWhiteHeader}>About aBion</Text>
            <View style={styles.content}>
              <ABionIcoLgSVG />
              <Text style={styles.boldText}>
                aBion
                <Text style={styles.text}>
                  {' '}
                  is the digital asset used to power automation in the network,
                  fueling transactions and autonomous decisions. The aBion token
                  runs on the Solana blockchain.
                </Text>
              </Text>
              <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://www.aBion.org')}>
                www.aBion.org
              </Text>
            </View>
          </View>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};
export default AboutAbionScreen;
