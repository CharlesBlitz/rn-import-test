import {StyleSheet, Dimensions} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import colors from './colors';
export const ScreenWidth = Dimensions.get('window').width;
export const ScreenHeight = Dimensions.get('window').height;

export const scale = ScreenWidth / 375;
export const scale2 = ScreenWidth / 200;
export const scale3 = ScreenWidth / 400;
export const scale4 = ScreenWidth / 430;
const commonStyles = StyleSheet.create({
  orText: {
    fontSize: 15 * scale,
    fontWeight: '500',
    color: 'white',
    textAlign: 'center',
    top: 4,
  },
  btn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20 * scale,
    borderRadius: 5,
    width: 160 * scale,
  },
  loginBtn: {
    flexDirection: 'row',
    // justifyContent: 'center',
    // justifyContent:'space-around',
    alignItems: 'center',
    marginTop: 20 * scale,
    borderRadius: 5,
    width: 162 * scale,
  },
  btnText: {
    fontSize: 9 * scale,
    fontWeight: '500',
    marginLeft: 7 * scale,
    paddingVertical: 14 * scale,
  },
  LoginBtnText: {
    fontSize: 9 * scale,
    fontWeight: '500',
    marginLeft: '-5%',
    paddingVertical: 14 * scale,
  },
  google: {
    backgroundColor: '#ffffff',
  },
  googleIcon: {
    width: 18.87 * scale,
    height: 20 * scale,
    left: '-13%',
  },
  googleText: {
    color: 'black',
    fontWeight: '500',
    fontSize: wp('2.85%'),
    left: 6,
  },
  facebook: {
    backgroundColor: colors.blue,
    paddingRight: 15 * scale,
  },
  facebookText: {
    color: 'white',
    fontWeight: '500',
    fontSize: wp('2.85%'),
    left: 6,
  },
  facebookIcon: {
    width: 18 * scale,
    height: 18 * scale,
    left: '-13%',
  },
  apple: {
    backgroundColor: colors.white,
  },
  appleText: {
    color: 'black',
    fontWeight: '500',
    fontSize: wp('2.85%'),
  },
  text: {
    color: colors.gray,
    fontSize: 14 * scale,
    fontWeight: '400',
  },
  container2: {
    paddingHorizontal: 25 * scale,
    flex: 1,
  },
  maintxtHeader: {
    color: colors.green,
    fontStyle: 'normal',
    fontWeight: '700',
    fontSize: 22 * scale,
    marginTop: 25 * scale,
    marginBottom: 20 * scale,
  },
  linkBlueText: {
    paddingVertical: 10 * scale,
    fontSize: 14 * scale,
    color: colors.blue,
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  bottomText: {
    color: 'white',
    paddingRight: 5 * scale,
    paddingVertical: 10 * scale,
    fontSize: 14 * scale,
    fontWeight: '500',
  },
  maintxtWhiteHeader: {
    color: colors.white,
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: 24 * scale,
    marginTop: 35 * scale,
    marginBottom: 20 * scale,
  },

  ///////////
  // container: {
  //   paddingHorizontal: 20 * scale,
  //   paddingVertical: 20 * scale,
  //   flex: 1
  // },
  // container2: {
  //   paddingHorizontal: '4.25%',
  //   flex: 1
  // },
  // bg_image: {
  //   position: 'absolute',
  //   top: 0,
  //   left: 0,
  //   right: 0,
  //   bottom: 0
  // },
  // bkcontainer: {
  //   zIndex: 100,
  //   position: 'absolute',
  //   left: WIDTH * 0.05,
  //   top: HEIGHT * 0.08,
  //   width: 40 * scale,
  //   height: 40 * scale
  // },
  // bk_touchable_container: {
  //   width: 20 * scale,
  //   height: 20 * scale
  // },
  // backbtn: {
  //   width: 9 * scale,
  //   height: 18 * scale
  // },

  // contbtn: {
  //   backgroundColor: colors.greenblue,
  //   borderRadius: 6 * scale
  // },

  // error: {
  //   color: '#FF5348',
  //   marginVertical: 15 * scale,
  //   justifyContent: 'center'
  // },
  // orTxt: {
  //   textAlign: 'center',
  //   color: '#fff',
  //   ,
  //   fontSize: 17 * scale,
  //   paddingTop: 35 * scale,
  //   paddingBottom: 10 * scale
  // },

  // maintxt_header_Terms: {
  //   color: colors.green,
  //   ,
  //   fontStyle: 'normal',
  //   fontWeight: '600'
  //   fontSize: 28 * scale,
  //   letterSpacing: 1.5,
  //   paddingTop: '18%',
  //   paddingBottom: '8%'
  // }
});
export default commonStyles;
