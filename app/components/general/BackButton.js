import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
  Text,
} from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

const BackButton = props => {
  const {transparentBG} = props;

  const toBack = () => {
    if (props.action) {
      props.action();
    } else {
      props.props.goBack();
    }
  };

  return (
    <View
      style={[
        styles.bgContainer,
        transparentBG
          ? {backgroundColor: 'transparent'}
          : {backgroundColor: colors.black0A},
      ]}>
      <TouchableOpacity style={styles.btnTouchableContainer} onPress={toBack}>
        <Ionicons name="chevron-back" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  bgContainer: {
    backgroundColor: colors.black0A,
    height: '10%',
    width: '100%',
  },
  btnTouchableContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15 * scale,
    paddingRight: 5 * scale,
    // paddingTop: aspectRatio > 1.6 ? 10* scale : 20 * scale,
    paddingTop: 35 * scale,
    position: 'absolute',
    // top: 40 * scale,
    // left: 20 * scale,
    zIndex: 1,
  },
});
