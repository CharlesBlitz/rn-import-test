import React from 'react';
import {StyleSheet, Text} from 'react-native';

import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';

function ErrorMessage({error, visible}) {
  if (!error) return null;

  return (
    <Text style={styles.error} numberOfLines={1}>
      {error}
    </Text>
  );
}

const styles = StyleSheet.create({
  error: {
    color: colors.red,
    fontSize: 10 * scale,
    fontWeight: '400',
  },
});

export default ErrorMessage;
