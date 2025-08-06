import React, {useState} from 'react';
import {View, StyleSheet, TextInput} from 'react-native';
import GradientBox from './GradientBox';

import ErrorMessage from './ErrorMessageSmall';

import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';

function ProfileField({name, error, style, containerStyle, ...otherProps}) {
  const [focus, setFocus] = useState(false);

  return (
    <View style={styles.container}>
      <GradientBox
        style={[
          styles.inputContainer,
          containerStyle,
          focus ? styles.inputBorder : '',
        ]}>
        <TextInput
          style={[styles.inputField, style]}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          {...otherProps}
        />
      </GradientBox>
      {error !== '' && (
        <View style={styles.errorContainer}>
          <ErrorMessage style={styles.errorText} error={error} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 10 * scale,
    // paddingRight: 150,
    position: 'relative',
    // height: 60 * scale,
  },
  inputContainer: {
    paddingVertical: 2 * scale,
    borderWidth: 1 * scale,
  },
  inputBorder: {
    borderColor: colors.green,
  },
  inputField: {
    paddingHorizontal: 20 * scale,
    color: 'white',
    fontSize: 18 * scale,
    flex: 1,
    fontWeight: '400',
    height: 60 * scale,
  },
  errorContainer: {
    position: 'absolute',
    bottom: -10 * scale,
    left: 5 * scale,
  },
});

export default ProfileField;
