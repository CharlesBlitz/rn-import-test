import {StyleSheet, Dimensions, StatusBar} from 'react-native';

import {scale, ScreenWidth, ScreenHeight} from '../../../config/CommonStyles';
import colors from '../../../config/colors';
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;
export default StyleSheet.create({
  statContainer: {
    display: 'flex',
    alignItems: 'center',
    marginVertical: '5%',
    width: ScreenWidth,
    flex: 0.9,
  },
  statContent: {
    flexDirection: 'column',
    width: '100%',
    paddingTop: 15 * scale,
    marginTop: 15 * scale,
    justifyContent: 'center',
    alignItems: 'center',
    // marginVertical: '5%',
  },
  sheetTitle: {
    fontSize: 14 * scale,
    color: colors.white,
    fontWeight: '500',
  },
  popOverStyleFirst: {
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    bottom: '-1%',
    left: '2%',
    // bottom: aspectRatio > 1.6 ? 0 : '5%',
    // left: aspectRatio > 1.6 ? 0 : '13%',
  },
});
