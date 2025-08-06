import {StyleSheet, Dimensions} from 'react-native';

import {scale, ScreenWidth, scale3} from '../../../config/CommonStyles';
import colors from '../../../config/colors';

// We can use this to make the overlay fill the entire width
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

export default StyleSheet.create({
  content: {
    flex: 1,

    paddingBottom: 200 * scale,
  },
  noRecentActivity: {
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.white,
    fontSize: 16 * scale,
    fontWeight: '500',
    width: '100%',
    height: '100%',
    paddingTop: '20%',
    textAlign: 'center',
  },
  aphidTextLogo: {
    marginHorizontal: 10 * scale,
    marginTop: 10 * scale,
  },
  switchToggle: {
    left: '100%',
    paddingTop: 5,
    position: 'absolute',
  },
  switchToggleContainer: {
    width: '50%',
    display: 'flex',
    flexDirection: 'row',
    minHeight: 40 * scale,
  },
  timeContainer: {
    width: '60%',
    display: 'flex',
    flexDirection: 'column',
    paddingLeft: 20,
    alignItems: 'center',
  },
  dashboardContainer: {
    height: 300,
  },
  abionContainer: {
    width: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    bottom: 10,
    left: 5,
  },
  earningsDataContainer: {
    display: 'flex',
    flexDirection: 'column',
    marginHorizontal: 20 * scale,
    marginTop: 45 * scale,
    marginBottom: '-42%',
    zIndex: 1,
    height: height / 3,
  },
  gridInfoContainer: {
    justifyContent: 'space-between',
    width: ScreenWidth,
  },
  gridTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20 * scale,
    marginBottom: 10 * scale,
  },
  gridActivityTitle: {
    fontSize: 16 * scale,
    fontWeight: '500',
    color: colors.white,
  },
  verifyTitle: {
    fontSize: 16 * scale,
    fontWeight: '700',
    color: colors.white,
  },
  learnMoreText: {
    fontSize: 11 * scale,
    fontWeight: '400',
    color: colors.blueLink,
    paddingTop: 5 * scale,
  },
  seeAllText: {
    fontSize: 13 * scale,
    fontWeight: '500',
    color: colors.green,
    paddingTop: 5 * scale,
  },
  showContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    height: '20%',
  },
  titleText: {
    fontSize: 15 * scale,
    fontWeight: '500',
    color: colors.white,
    marginLeft: -10,
    marginRight: 20,
  },
  abionText: {
    left: 95,
    bottom: 60,
    fontSize: 15 * scale,
    fontWeight: '500',
    color: colors.white,
  },
  earningsTotalText: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    fontSize: 12 * scale,
    fontWeight: '500',
    color: colors.white,
    flexDirection: 'column',
    paddingBottom: '10%',
  },
  earningsTotal: {
    color: 'white',
    fontWeight: '700',
    fontSize: 30 * scale3,
    alignSelf: 'flex-start',
    flexDirection: 'column',
  },
  timeTotal: {
    color: 'white',
    fontWeight: '700',
    fontSize: 14 * scale3,
    alignSelf: 'center',
    flexDirection: 'column',
  },
  currencyText: {
    fontSize: 10 * scale,
    fontWeight: '500',
    color: colors.white,
  },
  abionEarningsTotal: {
    color: 'white',
    fontWeight: '700',
    fontSize: 28 * scale,
    alignSelf: 'flex-end',
    // marginLeft: 100,
  },
  abionCurrencyText: {
    fontSize: 10 * scale,
    fontWeight: '400',
    color: colors.white,
    alignSelf: 'flex-end',
    // marginLeft: 92,
  },
  earningsSubText: {
    fontSize: 11 * scale,
    fontWeight: '400',
    color: colors.gray,
    marginTop: '10%',
    height: '40%',
    // lineHeight: 16.5,
  },
  PopoverStyle: {
    position: 'absolute',
    zIndex: 1,
    width: '100%',
    top: aspectRatio > 1.6 ? 0 : '15%',
  },
  // overlayContainer: {
  //   flex: 1,
  // },
  // overlayImg: {
  //   flex: 1,
  //   justifyContent: 'center',
  // },
  // overlay: {
  //   flex: 1,
  //   position: 'absolute',
  //   left: 0,
  //   top: 0,
  //   opacity: 0.95,
  //   backgroundColor: 'black',
  //   width: '100%',
  //   height: '110%',
  //   zIndex: 0,
  // },
  // buffer: {
  // height: '30%',
  // paddingBottom: 20,
  // },
  verifyEmailContainer: {
    padding: 7,
    marginBottom: -20,
    flexDirection: 'row',
    backgroundColor: '#FF0000',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 100,
  },
  verifyEmailButton: {
    borderWidth: 1,
    width: '25%',
    borderColor: '#fff',
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  verifyEmailText: {
    textAlign: 'center',
    paddingVertical: 7,
    color: '#FF5348',
  },
  clockimg: {
    width: '22%',
    height: '100%',
  },
  defaultImageStyle: {
    // aspectRatio: 3 / 3,
    width: 46 * scale,
    height: 46 * scale,
    borderRadius: 23 * scale,
  },
  logoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
