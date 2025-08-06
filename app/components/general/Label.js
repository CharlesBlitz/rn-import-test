import React from 'react';
import {StyleSheet, Text} from 'react-native';

import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';

const Label = ({label, visible}) => {
  if (!label) return null;

  return (
    <Text style={styles.label} numberOfLines={1}>
      {label}
    </Text>
  );
};

const styles = StyleSheet.create({
  label: {
    marginTop: 10 * scale,
    color: colors.gray97,
    fontSize: 8 * scale,
    fontWeight: '400',
    left: 3,
  },
});

export default Label;
