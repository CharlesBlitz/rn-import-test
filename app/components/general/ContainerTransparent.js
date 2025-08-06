import React from 'react';
import {StyleSheet, SafeAreaView, StatusBar} from 'react-native';
import colors from '../../config/colors';
import {addAlphaToColor} from '../../utils/uiHelpers';

function ContainerTransparent({children, alpha = 0.75}) {
  const styles = StyleSheet.create({
    screen: {
      backgroundColor: addAlphaToColor(colors.black0A, alpha),
      flex: 1,
    },
  });
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={'transparent'} />
      {children}
    </SafeAreaView>
  );
}

export default ContainerTransparent;
