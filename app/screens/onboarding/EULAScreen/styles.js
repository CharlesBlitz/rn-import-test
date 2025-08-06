import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale, ScreenWidth} from '../../../config/CommonStyles';

export default StyleSheet.create({
  headerText: {
    paddingHorizontal: 35 * scale,
  },
  textBody: {
    fontSize: 15 * scale,
    fontWeight: '500',
    color: colors.white,
    paddingBottom: 80 * scale,
  },
  scrollContainer: {
    paddingHorizontal: 35 * scale,
    flex: 1,
  },
  bottomOptions: {
    alignItems: 'center',
    bottom: 0,
    position: 'absolute',
    backgroundColor: colors.black0A,
    paddingBottom: 20 * scale,
    zIndex: 1,
  },
  cancelAgreeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40 * scale,
    paddingVertical: 20 * scale,
    width: ScreenWidth,
  },
  agreeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 17 * scale,
    color: colors.white,
    fontWeight: '400',
  },
  agreeText: {
    fontSize: 17 * scale,
    color: 'white',
    paddingRight: 10 * scale,
    fontWeight: '400',
  },
});
