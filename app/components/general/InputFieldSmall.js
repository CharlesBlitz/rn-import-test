import React, {useState} from 'react';
import {View, StyleSheet, TextInput} from 'react-native';
import GradientBox from './GradientBox';

import ErrorMessage from './ErrorMessage';

import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';

function InputField({
  name,
  error,
  style,
  container,
  gradient = true,
  ...otherProps
}) {
  const [focus, setFocus] = useState(false);

  return (
    <View style={styles.container}>
      {gradient && (
        <GradientBox
          style={[
            styles.inputContainer,
            container,
            focus ? styles.inputBorder : '',
          ]}>
          <TextInput
            style={[styles.inputField, style]}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            {...otherProps}
          />
        </GradientBox>
      )}
      {!gradient && (
        <TextInput
          style={[styles.inputField, style]}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          {...otherProps}
        />
      )}
      {error !== '' && (
        <View style={styles.errorContainer}>
          <ErrorMessage error={error} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: '4%',
    position: 'relative',
    alignItems: 'center',
    top: -20,
  },
  inputContainer: {
    paddingVertical: '1%',
    width: '70%',
    borderWidth: 1 * scale,
  },
  inputBorder: {
    borderColor: colors.green,
  },
  inputField: {
    paddingHorizontal: '30%',
    color: 'white',
    fontSize: 14 * scale,
    flex: 1,
    fontWeight: '400',
  },
  errorContainer: {
    position: 'absolute',
    bottom: 0 * scale,
  },
});

export default InputField;
