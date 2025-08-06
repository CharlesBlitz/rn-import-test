import React from 'react';
import {StyleSheet, Image, Dimensions} from 'react-native';

import GradientBox from './GradientBox';
import colors from '../../config/colors';

import {scale} from '../../config/CommonStyles';
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;
const imageCard = props => {
  return (
    <GradientBox style={styles.card}>
      <Image source={props.cloneImage} style={styles.cloneImage} />
    </GradientBox>
  );
};

export default imageCard;

const styles = StyleSheet.create({
  card: {
    width: aspectRatio > 1.6 ? 102 * scale : 80 * scale,
    height: aspectRatio > 1.6 ? 134 * scale : 108 * scale,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20 * scale,
    padding: 17 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white,
    borderRadius: 10 * scale,
  },
  cloneImage: {
    width: 50 * scale,
    height: 50 * scale,
    resizeMode: 'contain',
    // left: -2
  },
});
