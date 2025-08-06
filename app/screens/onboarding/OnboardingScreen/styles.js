import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale, ScreenHeight, ScreenWidth} from '../../../config/CommonStyles';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
  },
  content: {
    height: ScreenHeight,
    width: ScreenWidth,
    marginTop: 10 * scale,
    paddingHorizontal: 18 * scale,
    paddingVertical: 25 * scale,
  },
  existingUser: {
    paddingBottom: 20 * scale,
    paddingTop: 20 * scale,
  },
  warningTextContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
  warningText: {
    textAlign: 'center',
    color: colors.gray,
    fontSize: 8 * scale,
    lineHeight: 18 * scale,
    fontWeight: '300',
  },
  carouselImage: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    height: ScreenHeight * 0.15,
    alignItems: 'center',
  },
  botImage: {
    alignSelf: 'flex-end',
    width: 35 * scale,
    height: 150 * scale,
  },
  cloningImage: {
    alignSelf: 'center',
    width: 150 * scale,
    height: 150 * scale,
  },
  apteraImage: {
    alignSelf: 'center',
    width: 140 * scale,
    height: 50 * scale,
  },
  useCaseImage: {
    // alignSelf: 'center',
    // height: 225 * scale,
  },
  idImage: {
    alignSelf: 'center',
    height: 210 * scale,
  },
  carouselImgContainer2: {
    width: 72 * scale,
    height: 90 * scale,
    alignSelf: 'center',
    marginTop: '5%',
    alignItems: 'center',
  },
  carousel: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: '10%',
    marginTop: '50%',
    // paddingHorizontal: 15 * scale,
  },
  carouselTxt: {
    textAlign: 'left',
    color: colors.white,
    lineHeight: 20 * scale,
    letterSpacing: 1,
    fontWeight: '300',
    fontSize: 14 * scale,
  },
  carouselGreen: {
    textAlign: 'center',
    color: colors.green,
    lineHeight: 21 * scale,
    letterSpacing: 1,
    fontWeight: '300',
    fontSize: 13 * scale,
  },
  // carouselGreenText: {
  //   color: colors.green
  // },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipContainerStyle: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
  },
  skipStyle: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16 * scale,
  },
  skipSpace: {
    marginRight: 45 * scale,
  },
  circ: {
    position: 'absolute',
    borderRadius: 1000,
  },
  green: {
    height: 321 * scale,
    width: 321 * scale,
    top: 10 * scale,
    right: -170 * scale,
    backgroundColor: colors.green,
    opacity: 0.1,
  },
  purple: {
    height: 284 * scale,
    width: 284 * scale,
    bottom: -10 * scale,
    left: -150 * scale,
    backgroundColor: colors.purple,
    opacity: 0.1,
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  renderView: {
    borderRadius: 5 * scale,
    paddingTop: ScreenWidth / 5,
    marginLeft: 0,
    marginRight: 0,
  },
  renderviewText: {
    textAlign: 'left',
    color: colors.green,
    fontSize: 18 * scale,
    fontWeight: '800',
    letterSpacing: 2,
    lineHeight: 21,
    top: '-10%',
    textTransform: 'uppercase',
  },
  dotStyle: {
    width: 13 * scale,
    height: 13 * scale,
    borderRadius: 15 * scale,
    marginHorizontal: 0,
    backgroundColor: colors.greenblue,
  },
});
