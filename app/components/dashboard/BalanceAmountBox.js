import React, {useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';

import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';

function BalanceAmountBox({ name, error, style, textColor, gradient, icon, text, ...otherProps   }) {
  const [focus, setFocus] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.borderBox}>
      <Image source={icon}></Image>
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
    paddingVertical: 14 * scale,
    color: colors.green,
    fontSize: 15 * scale,
    flex: 1,
    fontWeight: '500'
  },
  borderBox: {
    paddingHorizontal: '10%',
    paddingVertical: '1%',
    backgroundColor: 'transparent',
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
  }
});

export default BalanceAmountBox;
