import React, {useState} from 'react';
import {View, StyleSheet, TextInput} from 'react-native';
import GradientBox from './GradientBox';

import ErrorMessage from './ErrorMessage';

import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';
import Label from './Label';

function InputField({
  name,
  error,
  style,
  container,
  gradient = true,
  onBlur,
  label,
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
            focus && styles.inputBorder,
          ]}>
          <TextInput
            style={[
              styles.inputField,
              style,
              focus ? styles.inputBorder : null,
            ]}
            onFocus={() => {
              setFocus(true);
            }}
            onBlur={() => {
              if (onBlur) {
                onBlur(name);
              }
              setFocus(false);
            }}
            {...otherProps}
          />
        </GradientBox>
      )}
      {!gradient && (
        <TextInput
          style={[
            styles.inputField,
            style,
            focus && styles.inputBorder,
            focus ? {borderColor: colors.green} : null,
          ]}
          onFocus={() => setFocus(true)}
          onBlur={() => {
            if (onBlur) {
              onBlur(name);
            }
            setFocus(false);
          }}
          {...otherProps}
        />
      )}
      {label !== '' && (
        <View style={styles.errorContainer}>
          <Label label={label} />
        </View>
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
  },
  inputContainer: {
    paddingVertical: '1%',
    borderWidth: 1.5 * scale,
    borderRadius: 4 * scale,
    width: '100%',
    height: 'auto',
  },
  inputBorder: {
    borderColor: colors.green,
    borderWidth: 1.5 * scale,
    borderRadius: 4 * scale,
  },
  inputField: {
    paddingHorizontal: 20 * scale,
    color: 'white',
    fontSize: 14 * scale,
    flex: 1,
    fontWeight: '400',
    borderRadius: 4 * scale,
    width: '99.5%',
    alignSelf: 'center',
  },
  errorContainer: {
    position: 'absolute',
    bottom: 0 * scale,
  },
});

export default InputField;
