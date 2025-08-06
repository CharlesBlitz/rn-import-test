import React from 'react';
import {View, TextInput, StyleSheet} from 'react-native';
import GradientBox from './GradientBox';

import colors from '../../config//colors';
import commonStyles from '../../config//CommonStyles';

const TextField = ({
  containerStyle,
  style = {},
  value,
  onChangeText,
  ...otherProps
}) => {
  return (
    <GradientBox style={[styles.container, containerStyle]}>
      <TextInput
        placeholderTextColor={colors.medium}
        style={[commonStyles.text, style.inputStyle, style]}
        onChangeText={onChangeText}
        value={value}
        {...otherProps}
      />
    </GradientBox>
  );
};

export default TextField;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputStyle: {
    width: '100%',
  },
});
