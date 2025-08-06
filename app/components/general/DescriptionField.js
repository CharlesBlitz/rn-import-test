import React, {useState} from 'react';
import {View, StyleSheet, TextInput} from 'react-native';
import GradientBox from './GradientBox';

import ErrorMessage from './ErrorMessage';

import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';

function ProfileField({name, error, style, ...otherProps}) {
  const [focus, setFocus] = useState(false);

  return (
    <View style={styles.container}>
      <GradientBox
        style={[styles.inputContainer, focus ? styles.inputBorder : '']}>
        <TextInput
          style={[styles.inputField, style]}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          {...otherProps}
        />
      </GradientBox>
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
    paddingTop: 10 * scale,
    paddingBottom: 10 * scale,
    position: 'relative',
  },
  inputContainer: {
    paddingVertical: 25 * scale,
    borderWidth: 1 * scale,
  },
  inputBorder: {
    borderColor: colors.green,
  },
  inputField: {
    paddingHorizontal: 20 * scale,
    color: 'white',
    fontSize: 15 * scale,
    flex: 1,
    fontWeight: '400',
  },
  errorContainer: {
    position: 'absolute',
    bottom: 6 * scale,
  },
});

export default ProfileField;
