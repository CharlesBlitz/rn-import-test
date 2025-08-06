import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

export default StyleSheet.create({
  container: {
    backgroundColor: colors.black0A,
    flexGrow: 1,
    paddingHorizontal: 20 * scale,
  },
  title: {
    marginTop: 40 * scale,
    marginBottom: 33 * scale,
    color: colors.green,
    fontSize: 22 * scale,
    fontWeight: '700',
  },
  inputField: {
    paddingVertical: 22 * scale,
    paddingHorizontal: 16 * scale,
  },
  forgotPassBtn: {
    marginTop: 30 * scale,
    color: 'white',
  },
  socalContainer: {
    marginTop: 10 * scale,
  },
  socalBtns: {
    alignItems: 'center',
  },
  bottomTextContainer: {
    marginVertical: 40 * scale,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signInBtnSize: {
    width: '20%',
    justifyContent: 'center',
    marginLeft: '10%',
  },
  signInBtnSize2: {
    width: '20%',
    justifyContent: 'center',
    marginLeft: '8%',
  },
  signInTextContainer: {
    width: '80%',
  },
  signInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: 'white',
    borderRadius: 10 * scale,
    marginTop: 10,
    // paddingVertical: 10 * scale,
    // paddingHorizontal: 10 * scale,
    height: 50 * scale,
  },
  signInBtnText: {
    // fontFamily: "Helvetica Neue",
    fontSize: 18 * scale,
    fontWeight: '700',
    color: 'black',
    // marginLeft: 50 * scale,
    // marginBottom: 2 * scale,
    letterSpacing: 1,
    left: '-45%',
    // textAlign: 'center',
  },
  signInBtnTextPurple: {
    // fontFamily: "Helvetica Neue",
    fontSize: 18 * scale,
    fontWeight: '700',
    color: colors.purple,
    letterSpacing: 1,
    left: '-45%',
    // marginBottom: 2 * scale,
  },
  signInBtnIcon: {
    width: '35%',
    height: 35 * scale,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // position: 'absolute',
    left: '-50%',
  },
});
