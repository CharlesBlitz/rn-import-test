/* eslint-disable prettier/prettier */
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import  MaterialCommunityIcons  from 'react-native-vector-icons/MaterialCommunityIcons';

import colors from '../../config/colors';
import { scale } from '../../config/CommonStyles';

const ACloneCardSmall = props => {
  return (
    <View>
      <MaterialCommunityIcons
        name="pencil"
        size={20}
        color="gray"
        style={styles.pencil}
      />
      <Image source={props.cloneImage} style={styles.cloneImage} />
      <Text
        numberOfLines={1}
        style={[
          styles.cardTitle,
          props.status === 'active'
            ? styles.activeCardTitle
            : styles.inActiveCardTitle
        ]}>
        {props.nameOfClone}
      </Text>
      <Text
        numberOfLines={1}
        style={[
          styles.cardDescription,
          props.status === 'active'
            ? styles.activeCardDescription
            : styles.inActiveCardDescription
        ]}>
        {props.cloneDescription}
      </Text>
    </View>
  );
};

export default ACloneCardSmall;

const styles = StyleSheet.create({
  card: {
    position: 'relative',
    width: 157 * scale,
    height: 157 * scale,
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: colors.gray1A,
    padding: 17 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale
  },
  cardTitle: {
    fontWeight: '500',
    fontSize: 18 * scale,
    left: -10 * scale,
    marginBottom: 5 * scale
  },
  activeCardTitle: {
    color: colors.green,
  },
  inActiveCardTitle: {
    color: colors.gray6B,
    // bottom: 10,
  },
  cardDescription: {
    fontWeight: '400',
    fontSize: 12 * scale,
    left: -10 * scale,
  },
  activeCardDescription: {
    color: colors.white,
  },
  inActiveCardDescription: {
    color: colors.gray6B
  },
  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  cloneImage: {
    width: 70 * scale,
    height: 151 * scale,
    resizeMode: 'contain'
  },
  pencil: {
    position: 'absolute',
    top: 60 * scale,
    right: -3 * scale
  }
});
