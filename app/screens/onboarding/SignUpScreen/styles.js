import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

export default StyleSheet.create({
  container: {
    backgroundColor: colors.black0A,
    flexGrow: 1,
    paddingHorizontal: 20 * scale,
  },
  headerContainer: {
    flexDirection: 'row',
  },
  title: {
    marginTop: 22 * scale,
    marginBottom: 10 * scale,
    color: colors.green,
    fontSize: 20 * scale,
    fontWeight: '700',
  },
  info: {
    marginTop: 27 * scale,
    marginLeft: 10 * scale,
    width: 10,
    height: 10,
  },
  subtitle: {
    marginTop: 27 * scale,
    marginLeft: 10 * scale,
    lineHeight: 16 * scale,
    color: colors.white,
    fontSize: 14 * scale,
    fontWeight: '400',
  },
  inputField: {
    padding: 12 * scale,
    height: 55 * scale,
    borderRadius: 4 * scale,
    borderWidth: 1 * scale,
  },
  socalContainer: {
    marginTop: -5 * scale,
  },
  socalBtns: {
    marginTop: 10 * scale,
  },
  socalBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomTextContainer: {
    marginTop: 0 * scale,
    paddingBottom: 20 * scale,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signUpBtnSize: {
    width: '20%',
    justifyContent: 'center',
    marginLeft: '10%',
  },
  signUpBtnSize2: {
    width: '20%',
    justifyContent: 'center',
    marginLeft: '8%',
  },
  signUpTextContainer: {
    width: '80%',
  },
  signUpBtn: {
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
  signUpBtnText: {
    // fontFamily: "Helvetica Neue",
    fontSize: 18 * scale,
    fontWeight: '700',
    color: 'black',
    // marginLeft: 50 * scale,
    // marginBottom: 2 * scale,
    letterSpacing: 1,
    left: '-35%',
  },
  signUpBtnTextPurple: {
    // fontFamily: "Helvetica Neue",
    fontSize: 18 * scale,
    fontWeight: '700',
    color: colors.purple,
    letterSpacing: 1,
    left: '-35%',
    // marginBottom: 2 * scale,
  },
  signUpBtnIcon: {
    width: '35%',
    height: 35 * scale,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // position: 'absolute',
    left: '-50%',
  },
});
