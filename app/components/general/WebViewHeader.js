import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';
import {LogoNetworkSmall} from '../../assets/icons/LogoNetworkSmall';
import {LoadingDots} from '../operators/LoadingDots';

const WebViewHeader = ({
  image,
  leftButtonCallback,
  rightButtonCallback,
  // canGoBack,
  canGoForward,
  ...props
}) => {
  const toBack = () => {
    if (props.action) {
      props.action();
    } else {
      props.props.goBack();
    }
  };

  return (
    <View style={styles.bgContainer}>
      <TouchableOpacity
        style={styles.btnTouchableContainer}
        onPress={leftButtonCallback}
        // disabled={!canGoBack}
      >
        <Ionicons name="chevron-back" size={32} color={'white'} />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.btnTouchableContainer}
        onPress={rightButtonCallback}
        disabled={!canGoForward}>
        <Ionicons
          name="chevron-forward"
          size={32}
          color={canGoForward ? 'white' : 'gray'}
        />
      </TouchableOpacity>
      <View style={{marginRight: 20 * scale}}>
        <LogoNetworkSmall height={25 * scale} width={25 * scale} />
      </View>
      <LoadingDots width={'45%'} />
      {image && (
        <View
          style={{
            width: 35 * scale,
            height: 35 * scale,
            borderRadius: '50%',
            marginLeft: 12 * scale,
          }}>
          <Image source={{uri: image?.uri}} style={styles.logoImage} />
        </View>
      )}
    </View>
  );
};

export default WebViewHeader;

const styles = StyleSheet.create({
  bgContainer: {
    backgroundColor: colors.black0A,
    height: '10%',
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    alignSelf: 'center',
  },
  btnTouchableContainer: {
    marginRight: 20 * scale,
  },
  logoImage: {
    width: 35 * scale,
    height: 35 * scale,
  },
});
