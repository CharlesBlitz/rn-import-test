import React from 'react';
import {StyleSheet, TouchableOpacity, View, Dimensions} from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
import GradientButtonBorder from '../../components/general/GradientButtonBorder';
import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

const BackButton = props => {
  const toBack = () => {
    if (props.action) {
      props.action();
    } else {
      props.props.goBack();
    }
  };

  return (
    <View style={styles.bgContainer}>
      <GradientButtonBorder
        onPress={toBack}
        title="I Understand"
        color1={'#00F8BE'}
        color2={'#00F8BE'}
      />
    </View>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  bgContainer: {
    backgroundColor: colors.black0A,
    height: '10%',
    width: '60%',
    top: '70%',
    left: '2%',
    display: 'flex',
    alignSelf: 'center',
    justifyContent: 'center'
  },
  btnTouchableContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15 * scale,
    zIndex: 1,
  }
});
