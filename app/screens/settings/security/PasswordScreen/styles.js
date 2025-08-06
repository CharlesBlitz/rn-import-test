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
    marginTop: 10 * scale,
    marginLeft: 18 * scale,
  },
  title: {
    marginTop: 40 * scale,
    marginBottom: 33 * scale,
    color: colors.green,
    fontSize: 22 * scale,
    fontWeight: '700',
  },
  inputField: {
    paddingVertical: 20 * scale,
    paddingHorizontal: 16 * scale,
  },
  submitBtnContainer: {
    marginTop: 90 * scale,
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
