import React from 'react';
import {StyleSheet} from 'react-native';
import {LinearGradient} from 'react-native-linear-gradient';

import GradientBox from './GradientBox';
import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

const GradientBorderBoxToolTips = ({style, containerStyle, children}) => {
  return (
    <LinearGradient
      style={{...styles.box, ...containerStyle}}
      colors={[colors.purple, colors.green]}
      start={{x: 1, y: 0.2}}
      end={{x: 1, y: 1}}>
      <LinearGradient
        style={{...styles.box, ...style}}
        colors={[colors.black0A, colors.gray1A]}
        start={{x: 1, y: 0.2}}
        end={{x: 1, y: 1}}>
        {children}
      </LinearGradient>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 10 * scale,
    padding: 1 * scale,
    zIndex: 0,
  },
  box: {
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
    zIndex: 0,
  },
});

export default GradientBorderBoxToolTips;
