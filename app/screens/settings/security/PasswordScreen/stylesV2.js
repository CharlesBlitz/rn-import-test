import {StyleSheet} from 'react-native';

import colors from '../../../../config/colors';
import {scale} from '../../../../config/CommonStyles';

export default StyleSheet.create({
  container: {
    backgroundColor: colors.black0A,
    flexGrow: 1,
    paddingHorizontal: 20 * scale,
  },
  backBtn: {
    marginTop: 0 * scale,
    marginLeft: 10 * scale,
    margin: -25 * scale,
  },
  maintxtWhiteHeader: {
    color: colors.white,
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: 24 * scale,
    marginTop: 35 * scale,
    marginBottom: 50 * scale,
  },
  inputField: {
    paddingVertical: 22 * scale,
    paddingHorizontal: 16 * scale,
  },
  socalContainer: {
    marginTop: 20 * scale,
  },
  changeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.green,
    borderRadius: 10 * scale,
    paddingVertical: 10 * scale,
    marginTop: 20 * scale,
  },
  signInBtnText: {
    fontSize: 18 * scale,
    fontWeight: '500',
    color: colors.charcoal,
    marginLeft: '22%',
    letterSpacing: 2,
    lineHeight: 22,
  },
  alertText: {
    marginTop: 60 * scale,
    fontSize: 17 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    textAlign: 'center',
    color: 'white',
  },
});
