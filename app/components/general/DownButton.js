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
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

const DownButton = props => {
  const toBack = () => {
    if (props.action) {
      props.action();
    } else {
      props.props.goBack();
    }
  };

  return (
    <View style={styles.bgContainer}>
      <TouchableOpacity style={styles.btnTouchableContainer} onPress={toBack}>
        <Text>{'⌄'}</Text>
        {/*<Ionicons name="chevron-down" size={32} color="white" />*/}
      </TouchableOpacity>
    </View>
  );
};

export default DownButton;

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
    marginLeft: '46%',
    paddingRight: 5 * scale,
    // paddingTop: aspectRatio > 1.6 ? 10* scale : 20 * scale,
    paddingTop: '145%',
    position: 'absolute',
    // top: 40 * scale,
    // left: 20 * scale,
    zIndex: 1,
  },
});
