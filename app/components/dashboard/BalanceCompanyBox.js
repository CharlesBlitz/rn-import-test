import React, { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { scale } from '../../config/CommonStyles';
import colors from '../../config/colors';

function BalanceCompanyBox({ name, error, style, textColor, gradient, icon, text, ...otherProps   }) {
  const [focus, setFocus] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.borderBox}>
      <Image source={icon} style={styles.icon}></Image>
      <Text style={[styles.text, style]}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    height: '10%',
  },
  text: {
    paddingHorizontal: 30 * scale,
    color: colors.white,
    fontSize: 14 * scale,
    flex: 1,
    fontWeight: '400',
    top: '-30%',
    width: 150,
    left: '-25%',
  },
  borderBox: {
    // justifyContent: 'center',
    // alignItems: 'center',
    paddingHorizontal: '30%',
    paddingVertical: '2.5%',
    backgroundColor: 'transparent',
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
  },
  icon: {
    left: '-55%',
    top: '15%',
    height: 24,
    width: 22,
  }
});

export default BalanceCompanyBox;
