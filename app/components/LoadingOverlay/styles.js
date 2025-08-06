import {Dimensions, StyleSheet} from 'react-native';

import colors from '../../config/colors';
import {scale, ScreenHeight, ScreenWidth} from '../../config/CommonStyles';

const {height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black0A,
  },
  content: {
    height: ScreenHeight,
    width: ScreenWidth,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -30 * scale,
  },
  circ: {
    position: 'absolute',
    borderRadius: 1000,
  },
  green: {
    height: 410 * scale,
    width: 410 * scale,
    top: -50 * scale,
    left: -150 * scale,
    backgroundColor: colors.green,
    opacity: 0.1,
  },
  purple: {
    height: 253 * scale,
    width: 253 * scale,
    bottom: 0,
    right: -120 * scale,
    backgroundColor: colors.purple,
    opacity: 0.1,
  },
  blurView: {
    position: 'absolute',
    top: -50 * scale,
    left: 0,
    bottom: -30 * scale,
    right: 0,
  },
  loadingText: {
    fontWeight: '300',
    fontSize: 14 * scale,
    textAlign: 'center',
    color: colors.gray,
    marginTop: 50 * scale,
  },
  imageContainer: {
    position: 'relative',
    width: ScreenWidth * 0.5,
    height: 120 * scale,
  },
  loadingIcon1: {
    flexDirection: 'row',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
  },
  loadingIcon2: {
    position: 'absolute',
    alignSelf: 'center',
    top: height * 0.4,
  },
  loadingIcon3: {
    position: 'absolute',
    top: 40 * scale,
    right: 0,
  },
  loadingImg: {
    width: 76 * scale,
    height: 76 * scale,
    alignSelf: 'center',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
