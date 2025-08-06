import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

export default StyleSheet.create({
  content: {
    paddingHorizontal: 20 * scale,
    paddingBottom: 90 * scale,
  },
  cloneInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15 * scale,
  },
  cloneImage: {
    width: 80 * scale,
    height: 80 * scale,
    borderRadius: 40 * scale,
  },
  noneImage: {
    width: 100 * scale,
    height: 80 * scale,
  },
  cloneTitle: {
    fontSize: 18 * scale,
    fontWeight: '500',
    color: colors.white,
    marginTop: 10 * scale,
  },
  // summonText: {
  //   fontSize: 12 * scale,
  //   color: colors.white,
  //   paddingTop: 15 * scale,
  //   fontWeight: '400',
  // },
  aphidImage: {
    top: 5,
    left: -5,
  },
  cloneImageSmall: {
    top: 7,
    left: -5,
    height: 18,
    width: 18,
  },
  warningImage: {
    top: '45%',
    left: '55%',
    height: 16,
    width: 16,
  },
  checkImage: {
    alignSelf: 'center',
    height: 11 * scale,
    width: 11 * scale,
    marginLeft: 5 * scale,
    top: 5 * scale,
    // left: 10,
  },
  developerContainer: {
    flexDirection: 'row',
    paddingTop: 15 * scale,
  },
  creatorText: {
    fontSize: 12 * scale,
    color: colors.white,
    paddingTop: 8 * scale,
    fontWeight: '400',
  },
  pluginContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    marginVertical: 30 * scale,
  },
  infoContainer: {
    top: -10,
  },
  gradientBtn: {
    flex: 0.5,
  },
  // previewBtn: {
  //   flexDirection: 'row',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   flex: 0.5
  // },
  // previewBtnText: {
  //   fontSize: 16 * scale,
  //   color: colors.white,
  //   fontWeight: '500',
  //   marginLeft: 10 * scale
  // },
  aBionText: {
    fontSize: 12 * scale,
    color: colors.gray6B,
    fontWeight: '400',
  },
  descriptionText: {
    fontSize: 12 * scale,
    color: 'white',
    lineHeight: 18 * scale,
    marginTop: 10 * scale,
    marginBottom: 20 * scale,
    fontWeight: '400',
  },
  screenshotContainer: {
    marginTop: 28 * scale,
    marginBottom: 135 * scale,
  },
  screenshotPhotoContainer: {
    flexDirection: 'row',
  },
  screenshotTitle: {
    fontSize: 18 * scale,
    color: 'white',
    fontWeight: '400',
  },
  environmentTitle: {
    fontSize: 14 * scale,
    color: 'white',
    fontWeight: '500',
  },
  screenshot: {
    marginTop: 20,
    marginRight: 20,
    flexDirection: 'row',
    height: 64 * scale,
    width: 50 * scale,
    borderRadius: 10,
  },
  earningDataContainer: {
    top: -150 * scale,
    // top: -60 * scale
  },
  earningsTitle: {
    fontSize: 15 * scale,
    fontWeight: '500',
    color: colors.white,
  },
  timeText: {
    fontSize: 32 * scale,
    fontWeight: '700',
    color: colors.white,
    marginTop: 24 * scale,
  },
  popOverStyleFirst: {
    position: 'absolute',
    zIndex: 1,
    left: 0,
    width: '100%',
    top: 225 * scale,
  },
});
