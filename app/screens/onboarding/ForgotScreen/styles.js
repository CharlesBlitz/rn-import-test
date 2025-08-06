import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

export default StyleSheet.create({
  container: {
    backgroundColor: colors.black0A,
    flexGrow: 1,
    paddingHorizontal: 25 * scale,
    marginTop: 15 * scale,
  },
  title: {
    color: colors.green,
    fontSize: 22 * scale,
    fontWeight: '700',
  },
  forgotBtn: {
    alignItems: 'center',
    marginTop: 110 * scale,
  },
  alertText: {
    marginTop: 22 * scale,
    fontSize: 17 * scale,
    lineHeight: 21 * scale,
    fontWeight: '400',
    textAlign: 'center',
    color: 'white',
  },
});
