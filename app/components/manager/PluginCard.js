import React from 'react';
import {Text, StyleSheet, Image} from 'react-native';

import GradientBox from '../general/GradientBox';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

const PluginCard = props => {
  return (
    <GradientBox style={styles.card}>
      {props.cardImage && (
        <Image source={props.cardImage} style={styles.cardImage} />
      )}
      {props.cardTitle && (
        <Text style={styles.cardTitle}>{props.cardTitle}</Text>
      )}
      {props.children}
    </GradientBox>
  );
};

export default PluginCard;

const styles = StyleSheet.create({
  card: {
    position: 'relative',
    width: 157 * scale,
    height: 157 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray1A,
    padding: 17 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
  },
  cardImage: {
    width: 50 * scale,
    height: 50 * scale,
    resizeMode: 'contain',
  },
  cardTitle: {
    fontWeight: '300',
    color: 'white',
    fontSize: 13 * scale,
    marginTop: 10 * scale,
  },
});
