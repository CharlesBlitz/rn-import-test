import {Dimensions, StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

const {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    backgroundColor: colors.black0A,
    flexGrow: 1,
    paddingHorizontal: 25 * scale,
    marginTop: 70 * scale,
    // justifyContent: 'space-between',
    zIndex: 10,
  },
  verificationContainer: {
    backgroundColor: colors.black0A,
    flexGrow: 1,
    paddingHorizontal: 25 * scale,
    marginTop: 15 * scale,
    zIndex: 10,
  },
  title: {
    // marginTop: 5 * scale,
    alignSelf: 'center',
    color: colors.green,
    fontSize: 22 * scale,
    fontWeight: '700',
  },
  back: {
    zIndex: 20,
  },
  forgotBtn: {
    alignItems: 'center',
    marginTop: 20 * scale,
  },
  inputField: {
    // paddingVertical: 16 * scale,
    alignSelf: 'center',
    fontSize: 17 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    textAlign: 'center',
    color: 'white',
    height: 75 * scale,
    marginRight: 10 * scale,
  },
  enterPrefixInputField: {
    borderWidth: 1 * scale,
    borderColor: colors.gray97,
    paddingVertical: 16 * scale,
    alignSelf: 'center',
    fontSize: 19 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    // textAlign: 'center',
    height: 75 * scale,
    width: 65 * scale,
  },
  enterNumberInputField: {
    paddingVertical: 16 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.gray97,
    fontSize: 19 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    height: 75 * scale,
    width: width - 120 * scale,
  },
  codePicker: {
    height: 75 * scale,
    width: 65 * scale,
  },
  codePickerText: {
    color: 'white',
    fontSize: 19 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    paddingTop: 18 * scale,
    borderWidth: 1.5 * scale,
    borderColor: colors.gray97,
    borderRadius: 5 * scale,
    width: 64 * scale,
    height: 63 * scale,
    textAlign: 'center',
  },
  labelStyle: {
    marginTop: 10 * scale,
    fontSize: 8 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    textAlign: 'center',
    color: 'white',
  },
  alertText: {
    marginTop: 5 * scale,
    fontSize: 14 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    textAlign: 'center',
    color: 'white',
  },
  phoneText: {
    marginTop: 10 * scale,
    fontSize: 14 * scale,
    lineHeight: 21 * scale,
    fontWeight: '700',
    textAlign: 'center',
    color: 'white',
  },
  linkText: {
    marginTop: 10 * scale,
    fontSize: 14 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    textAlign: 'center',
    color: '#0084F4',
  },
  inputContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    marginTop: '3%',
  },
  verificationInputContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    marginTop: 30 * scale,
  },
  enterInputContainer: {
    flexDirection: 'row',
    width: '100%',
    height: 75 * scale,
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 20,
  },
  phoneNumberImage: {
    width: 94,
    height: 180,
    alignSelf: 'center',
  },
  btnTouchableContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15 * scale,
    paddingRight: 5 * scale,
    paddingTop: 20 * scale,
  },
  root: {
    padding: 20,
  },
  codeFieldRoot: {
    marginTop: 20,
    width: '100%',
    justifyContent: 'space-between',
  },
  cellRoot: {
    width: 50 * scale,
    height: 74,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray97,
    borderRadius: 10,
    backgroundColor: colors.black0A,
  },
  focusCell: {
    borderColor: colors.green,
  },
  cellText: {
    color: 'white',
    fontSize: 26,
    textAlign: 'center',
    padding: 0, // Ensure there's no padding inside the TextInput
    margin: 0, // Ensure there's no margin inside the TextInput
    height: '100%', // Make sure the TextInput takes full height of the cell
    width: 45 * scale,
  },
});
