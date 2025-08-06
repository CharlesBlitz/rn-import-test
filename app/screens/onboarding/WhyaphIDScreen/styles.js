import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

export default StyleSheet.create({
  container: {
    backgroundColor: colors.black0A,
    flexGrow: 1,
    paddingHorizontal: 20 * scale,
  },
  container2: {
    flexDirection: 'row',
  },
  x: {
    left: 160,
    top: 15,
  },
  title: {
    marginTop: 22 * scale,
    lineHeight: 28 * scale,
    color: colors.green,
    fontSize: 22 * scale,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 200 * scale,
    lineHeight: 16 * scale,
    color: colors.white,
    fontSize: 14 * scale,
    fontWeight: '800',
  },
  subtitleGreen: {
    marginTop: 200 * scale,
    lineHeight: 16 * scale,
    color: colors.primary,
    fontSize: 14 * scale,
    fontWeight: '800',
  },
  text: {
    top: 35 * scale,
    // marginTop: 50 * scale,
    lineHeight: 21 * scale,
    color: colors.white,
    fontSize: 12 * scale,
    fontWeight: '400',
  },
  textGreen: {
    top: 35 * scale,
    // marginTop: 50 * scale,
    lineHeight: 21 * scale,
    color: colors.primary,
    fontSize: 12 * scale,
    fontWeight: '700',
  },
  fingerprintIco: {
    position: 'absolute',
    width: 131 * scale,
    height: 145 * scale,
    left: '5%',
    top: 75 * scale,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'center',
    padding: 14,
    width: '60%',
    marginVertical: 50,
    marginHorizontal: 70,
    top: '3%',
  },
  buttonText: {
    color: colors.charcoal,
    fontSize: 18 * scale,
    fontWeight: '500',
    lineHeight: 21 * scale,
    letterSpacing: 2,
  },
});
