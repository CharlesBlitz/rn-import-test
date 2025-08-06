import React, {useState} from 'react';
import {View, ScrollView, Text, Image, TouchableOpacity} from 'react-native';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import LoadingOverlay from '../../../components/LoadingOverlay';

import images from '../../../config/images';
import XSVG from '../../../assets/icons/x';

import routes from '../../../navigation/routes';
import styles from './styles';

// pop up sign up screen
const WhyaphIDScreen2 = ({navigation}) => {
  const [isPopUp, setIsPopUp] = useState(true);

  const gotIt = () => {
    navigation.navigate(routes.SIGNUP);
  };

  return (
    <Container style={{flex: 1}}>
      <ScrollView style={styles.container}>
        <View style={styles.imageContainer}>
          <Image
            source={images.aphidIDLogo}
            style={styles.fingerprintIcoCenter}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.subtitle}>
          Aphid ID
          <Text style={styles.text}>
            {' is your human identifier to manage Clones. Aphid ID\n' +
              'stores data on an encrypted decentralized network called IPFS.'}
          </Text>
        </Text>
        <View style={{height: 80}} />
        {isPopUp ? (
          <TouchableOpacity style={styles.button} onPress={() => gotIt()}>
            <Text style={styles.buttonText}>Got It</Text>
          </TouchableOpacity>
        ) : null}
        <View style={styles.warningTextContainer}>
          <Text style={styles.warningText}>
            Data is stored on IPFS. The InterPlanetary File System is an
            encrypted peer-to-peer network for storing and sharing data in a
            distributed file system.
          </Text>
        </View>
      </ScrollView>
    </Container>
  );
};

export default WhyaphIDScreen2;
