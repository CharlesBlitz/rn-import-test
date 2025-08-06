import React from 'react';
import {StyleSheet} from 'react-native';
import {LinearGradient} from 'react-native-linear-gradient';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

const GradientBox = ({style, children}) => {
  return (
    <LinearGradient
      style={{...styles.box, ...style}}
      colors={[colors.black0A, colors.black0A]}
      start={{x: 1, y: 0.2}}
      end={{x: 1, y: 1}}>
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  box: {
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
    zIndex: 0,
  },
});

export default GradientBox;
