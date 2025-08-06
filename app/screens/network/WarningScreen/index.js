import React, {useState, useEffect} from 'react';
import {
  Image,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import BackButtonLrg2 from '../../../components/general/BackButtonLrg2';
import GradientBoxOld from '../../../components/general/GradientBoxOld';
import styles from './styles';
import images from '../../../config/images';

const WarningScreen = props => {
  const navigation = useNavigation();

  return (
    <Container>
      <BackButton props={navigation} />
      <Content style={styles.content}>
        <View style={styles.container}>
          <Image source={images.warning} />
          <Text style={styles.title}>API Incident</Text>
          <Image source={images.commas} style={styles.commasImage} />
          <GradientBoxOld>
            <Text style={styles.description1}>
              "What is the API keys disclosure incident?"
            </Text>
            <Text style={styles.description2}>
              On December 28th, 2022 it was brought to our attention that a
              group of bad actors had posted sample files containing 100k
              3Commas customers' API keys. At this moment we are actively
              investigating the incident, and are taking all necessary steps to
              contain the situation and prevent any future discolsure incidents.
            </Text>
            <Text style={styles.description3}>
              Copyright 3Commas.io - "A cryptocurrency trade management platform
              offering DCA bots, Grid bots, Options bots, Futures bots, HODL
              bots, Scalper Terminal, and full Portfolio management all from a
              single convenient interface..." -3Commas
            </Text>
          </GradientBoxOld>
        </View>
        <View style={styles.container2}>
          <Text style={styles.readMore}>Read More</Text>
          <Text
            style={styles.linkText}
            onPress={() =>
              Linking.openURL(
                'https://3commas.io/blog/api-security-incident-faq',
              )
            }>
            https://3commas.io/blog/api-security-incident-faq
          </Text>
          <BackButtonLrg2 props={navigation} />
          <Text style={styles.footnote}>
            3Commas Technologies OU is an independent entity of Aphid. Aphid
            retrieves data from 3Commas only via API to your Aphid dashboard.
          </Text>
        </View>
      </Content>
    </Container>
  );
};

export default WarningScreen;
