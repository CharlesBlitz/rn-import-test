import React from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';
import images from '../../config/images';

const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

function ToolTip({
  popupOverText,
  left = true,
  upLeft = false,
  middle = false,
  margin = 70,
  onToolTipPress,
  upRight = false,
  closeIconLeft = false,
}) {
  return (
    <>
      {/* <View style={styles.container}>
      <ImageBackground source={images.overlayImg} resizeMode="cover" style={styles.bgImage}> */}
      <View style={{width: '70%', marginHorizontal: margin, zIndex: 10}}>
        {!left && upLeft && !upRight && (
          <Image
            source={images.circleImgWhite}
            style={styles.circleContainerImg}
          />
        )}
        {!left && !upLeft && upRight && (
          <Image
            source={images.circleImgWhite}
            style={styles.circleContainerImgRight}
          />
        )}
        <Pressable
          onPress={() => {
            onToolTipPress();
          }}
          style={
            closeIconLeft
              ? styles.closeIconImgContainerLeft
              : styles.closeIconImgContainer
          }>
          <Image source={images.onCloseImg} style={styles.closeImg} />
        </Pressable>

        <View
          style={styles.gradientBoxContainer}
          // containerStyle={{borderRadius: 28 * scale}}
        >
          <Text style={styles.carouseltxt}>{popupOverText}</Text>
        </View>
        {left && !upLeft && !upRight && (
          <Image
            source={images.circleImgWhite}
            style={styles.circleBottomLeft}
          />
        )}
        {!left && !upLeft && !upRight && middle && (
          <Image
            source={images.circleImgWhite}
            style={styles.circleBottomMiddle}
          />
        )}
        {!left && !upLeft && !upRight && !middle && (
          <Image
            source={images.circleImgWhite}
            style={styles.circleBottomRight}
          />
        )}
      </View>
      {/* </ImageBackground>
    </View> */}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    width: '100%',
    opacity: 1,
    // top: -45,
    // bottom: -50,
    // left: -50,
  },
  bgImage: {
    flex: 1,
    justifyContent: 'center',
    zIndex: 20,
  },
  circleContainerImg: {
    width: 30 * scale,
    height: 30 * scale,
    left: '15%',
    top: aspectRatio > 1.6 ? 62 : '19%',
    zIndex: 1,
  },
  circleContainerImgRight: {
    width: 30 * scale,
    height: 30 * scale,
    right: aspectRatio > 1.6 ? 50 : '25%',
    alignSelf: 'flex-end',
    top: aspectRatio > 1.6 ? 55 * scale : '19%',
    zIndex: 1,
  },
  closeIconImgContainer: {
    zIndex: 1,
    width: 40,
    height: 40,
    alignSelf: 'flex-end',
    top: aspectRatio > 1.6 ? 22 : '3%',
    right: aspectRatio > 1.6 ? -15 : 20,
  },
  closeIconImgContainerLeft: {
    zIndex: 1,
    width: 40,
    height: 40,
    alignSelf: 'flex-start',
    top: aspectRatio > 1.6 ? 22 : '3%',
    left: aspectRatio > 1.6 ? -15 : 20,
  },
  closeImg: {
    width: 40 * scale,
    height: 40 * scale,
  },
  carouseltxt: {
    textAlign: 'center',
    color: colors.black,
    lineHeight: 21 * scale,
    letterSpacing: 1,
    fontWeight: '300',
    alignSelf: 'flex-start',
    fontSize: 12 * scale,
  },
  gradientBoxContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    // backgroundColor: colors.white12,
    backgroundColor: colors.white,
    paddingHorizontal: 15 * scale,
    paddingVertical: 40 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 28 * scale,
    opacity: 1,
  },
  circleBottomLeft: {
    width: 30 * scale,
    height: 30 * scale,
    top: aspectRatio > 1.6 ? -22 : '-8%',
    left: '12%',
    zIndex: 1,
  },
  circleBottomRight: {
    width: 30 * scale,
    height: 30 * scale,
    top: aspectRatio > 1.6 ? -22 : '-9%',
    right: aspectRatio > 1.6 ? '25%' : '20%',
    zIndex: 1,
    alignSelf: 'flex-end',
  },
  circleBottomMiddle: {
    width: 30 * scale,
    height: 30 * scale,
    top: aspectRatio > 1.6 ? -22 : '-7%',
    zIndex: 1,
    alignSelf: 'center',
  },
});
export default ToolTip;
