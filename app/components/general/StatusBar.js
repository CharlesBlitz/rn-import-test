import React from 'react';
import { View, StyleSheet } from 'react-native';
import colors from '../../config/colors';
import { scale } from '../../config/CommonStyles';

export const CustomStatusBar = ({ status }) => {
  const getStatusStyle = () => {
    switch (status) {
      case 'Completed':
        return { backgroundColor: colors.green, width: '100%' };
      case 'Running':
        return { backgroundColor: colors.yellowDark, width: '50%', borderRadius: 4 }; // Adjust the width for progress
      case 'Idle':
        return { backgroundColor: '#555555', width: '100%' };
      case 'Failed':
        return { backgroundColor: colors.red, width: '100%' }; // Failed color if needed
      default:
        return { backgroundColor: '#555555', width: '100%' };
    }
  };

  return (
    <View style={styles.statusBarContainer}>
      <View style={[styles.statusBar, getStatusStyle()]} />
      {status === 'Running' && <View style={styles.remainingBar} />}
    </View>
  );
};

const styles = StyleSheet.create({
  statusBarContainer: {
    flexDirection: 'row',
    width: 40 * scale,
    height: 8 * scale,
    borderRadius: 4 * scale,
    overflow: 'hidden',
    backgroundColor: '#555555', // Default color for the remaining part
  },
  statusBar: {
    height: '100%',
  },
  remainingBar: {
    flex: 1,
    backgroundColor: '#555555', // Gray color for the remaining part
  },
  completed: {
    backgroundColor: colors.green,
  },
  running: {
    backgroundColor: colors.yellowDark,

  },
  idle: {
    backgroundColor: '#555555',
  },
  failed: {
    backgroundColor: colors.red,
  },
});

export default CustomStatusBar;
