import React from 'react';
import {StyleSheet, Text, TouchableOpacity, Image} from 'react-native';
// import { LinearGradient } from 'react-native-linear-gradient';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

const GradientButtonBorder = ({
  title,
  onPress,
  color1,
  color2,
  icon,
  disable = false,
}) => {
  return (
    <TouchableOpacity onPress={onPress} disabled={disable}>
      {/*<LinearGradient*/}
      {/*  style={styles.button}*/}
      {/*  colors={[color1, color2]}*/}
      {/*  start={[1, 0.21]}*/}
      {/*  end={[1, 1]}>*/}
      {/*  {icon && <Image source={icon} style={styles.icon} />}*/}
      <Text style={styles.text}>{title}</Text>
      {/*</LinearGradient>*/}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 25 * scale,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
    height: 50 * scale,
    borderWidth: 1,
    borderColor: colors.white,
  },
  text: {
    color: colors.charcoal,
    fontSize: 15 * scale,
    lineHeight: 22,
    fontWeight: '700',
    marginLeft: 2 * scale,
  },
  icon: {
    width: 24 * scale,
    height: 24 * scale,
    marginLeft: -15 * scale,
    marginBottom: 2 * scale,
  },
});

export default GradientButtonBorder;
