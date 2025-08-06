import React from 'react';
import {StyleSheet, SafeAreaView, StatusBar} from 'react-native';
import colors from '../../config/colors';

function Container({children}) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" />
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.black0A,
    flex: 1,
  },
});

export default Container;
