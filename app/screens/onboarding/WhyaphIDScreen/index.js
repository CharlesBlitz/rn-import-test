import React, {useState} from 'react';
import {ScrollView, View, Text, Image, TouchableOpacity} from 'react-native';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import LoadingOverlay from '../../../components/LoadingOverlay';

import images from '../../../config/images';
import XSVG from '../../../assets/icons/x';

import routes from '../../../navigation/routes';
import styles from './styles';

// terms got it screen
const WhyaphIDScreen = ({navigation}) => {
  const [isPopUp, setIsPopUp] = useState(false);

  const gotIt = () => {
    navigation.navigate(routes.SIGNUP);
  };

  return (
    <Container>
      <ScrollView style={styles.container}>
        <View style={styles.container2}>
          <Text style={styles.title}>Why aphID?</Text>
          {isPopUp ? (
            <View style={styles.xbutton}>
              <TouchableOpacity
                onPress={() => navigation.navigate(routes.SIGNUP)}>
                <XSVG />
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
        <Image
          source={images.aphidIDLogo}
          style={styles.fingerprintIco}
          resizeMode="contain"
        />
        <Text style={styles.subtitle}>
          aph
          <Text style={styles.subtitleGreen}>ID </Text>
          is your universal login system to {'\n'}
          access your collection of Clones
        </Text>
        <Text style={styles.text}>
          What if your favorite website platforms closed your account? All your
          data, friends, followers, and income would be gone forever. Own your
          data without a central authority with aph
          <Text style={styles.textGreen}>ID</Text>. aph
          <Text style={styles.textGreen}>ID </Text>
          stores data on a decentralized network called IPFS.{' '}
        </Text>
        <Text style={styles.text}>{'\n'}Key Benefits:</Text>
        <Text style={styles.text}>
          {'\n'}∙ Decentralized data storage{'\n'}∙ Connect on websites across
          the internet to automate decisions{'\n'}
          {/* ∙ Store your Aphid Bot Clone NFTs{'\n'} */}∙ Universal Metaverse
          avatar{'\n'}∙ Create pre-constructed actions in Control Panel{'\n'}
          {/* ∙ Connect multiple cryptocurrency wallets (Coming Soon) */}
        </Text>
        {!isPopUp ? (
          <TouchableOpacity style={styles.button} onPress={() => gotIt()}>
            <Text style={styles.buttonText}>Got It</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    </Container>
  );
};

export default WhyaphIDScreen;
