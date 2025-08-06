import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale, ScreenHeight, ScreenWidth} from '../../../config/CommonStyles';

export default StyleSheet.create({
  headerText: {
    paddingHorizontal: 35 * scale,
  },
  backbtn: {
    width: 10 * scale,
    height: 18 * scale,
    marginTop: 10 * scale,
  },
  scrollContainer: {
    paddingHorizontal: 35 * scale,
    flex: 1,
  },
  textBody: {
    fontSize: 15 * scale,
    fontWeight: '500',
    color: colors.white,
    paddingBottom: 90 * scale,
  },
  bottomOptions: {
    alignItems: 'center',
    bottom: 0,
    position: 'absolute',
    backgroundColor: colors.black0A,
    paddingBottom: 20 * scale,
    zIndex: 1,
  },
  termOptionsContainer: {
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: ScreenWidth,
  },
  viewBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: ScreenWidth,
    paddingHorizontal: 20 * scale,
    paddingVertical: 20 * scale,
    marginVertical: 1,
    backgroundColor: '#202020',
  },
  cancelagreecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40 * scale,
    paddingVertical: 20 * scale,
    width: ScreenWidth,
  },
  agreecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  txtBody2: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 17 * scale,
    fontWeight: '400',
    letterSpacing: 1,
    color: colors.green,
  },
  canceltxt: {
    fontSize: 17 * scale,
    fontWeight: '400',
    color: colors.white,
  },
  agreetxt: {
    fontSize: 17 * scale,
    fontWeight: '400',
    color: colors.white,
  },
});
