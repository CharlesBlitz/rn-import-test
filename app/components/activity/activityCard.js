import React from 'react';
import {View, Text, StyleSheet, Image, Dimensions} from 'react-native';

import GradientBox from '../general/GradientBox';
import colors from '../../config/colors';
import AphidGradientIcoSVG from '../../assets/icons/AphidGradientIco.js';

import {scale} from '../../config/CommonStyles';
import {Colors} from 'react-native/Libraries/NewAppScreen';
const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);
const ActivityCard = props => {
  return (
    <GradientBox style={styles.card} key={Math.random()}>
      <Image source={props.cloneImage} style={styles.cloneImage} />
      <Text
        numberOfLines={1}
        style={[
          styles.cardTitle,
          props.status === 'active'
            ? styles.activeCardTitle
            : styles.inActiveCardTitle,
        ]}>
        {props.nameOfClone}
      </Text>
      <View style={styles.bottomContainer}>
        {/* <Text
          numberOfLines={1}
          style={[
            styles.cardDescription,
            props.status === 'active'
              ? styles.activeCardDescription
              : styles.inActiveCardDescription
          ]}>
          {props.cloneDate}
        </Text> */}
        <Text numberOfLines={1} style={[styles.cardAmount]}>
          ${props.amountT}
        </Text>
      </View>
      {/* <Text
          numberOfLines={1}
          style={[
            styles.cardTime
          ]}>
          3:52pm PST
        </Text> */}
    </GradientBox>
  );
};

export default ActivityCard;

const styles = StyleSheet.create({
  card: {
    width: screenWidth / 2 - 20 * scale,
    height: 230 * scale,
    justifyContent: 'center',
    padding: 17 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
  },
  cardTitle: {
    fontWeight: '700',
    fontSize: 11 * scale,
    marginTop: 20 * scale,
    marginBottom: 5 * scale,
  },
  activeCardTitle: {
    color: colors.white,
  },
  inActiveCardTitle: {
    color: colors.white,
  },
  cardDescription: {
    fontWeight: '400',
    fontSize: 12 * scale,
    marginTop: 10 * scale,
  },
  cardAmount: {
    fontWeight: '400',
    fontSize: 12 * scale,
    color: '#A2A2A2',
    marginTop: 10 * scale,
  },
  cardTime: {
    fontWeight: '400',
    fontSize: 12 * scale,
    width: '80%',
    marginTop: 15 * scale,
    color: '#A2A2A2',
  },
  activeCardDescription: {
    color: '#A2A2A2',
  },
  inActiveCardDescription: {
    color: '#A2A2A2',
  },
  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    justifyContent: 'space-between',
  },
  cloneImage: {
    width: 80 * scale,
    height: 90 * scale,
    resizeMode: 'contain',
  },
  companyLogo: {
    position: 'absolute',
    top: 0,
    right: -10 * scale,
    width: 22 * scale,
    height: 21 * scale,
  },
});
