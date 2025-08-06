import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

function AppButton({
  title,
  onPress,
  color = 'primary',
  loading = false,
  commonStyles,
  textStyles,
  disabled = false,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        commonStyles,
        {backgroundColor: disabled ? colors.gray : colors[color]},
        // {backgroundColor: colors[color]},
      ]}
      onPress={onPress}
      disabled={disabled}>
      {loading ? (
        <ActivityIndicator size={30} color="#000" />
      ) : (
        <Text style={[styles.text, textStyles]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    // backgroundColor: colors.primary,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    width: '100%',
    marginVertical: 10,
  },
  text: {
    color: colors.charcoal,
    fontSize: 16 * scale,
    fontWeight: '500',
  },
});

export default AppButton;
