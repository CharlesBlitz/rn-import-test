import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

export default StyleSheet.create({
  container: {
    backgroundColor: colors.black0A,
    flex: 1,
    paddingHorizontal: 20 * scale,
  },
  container2: {
    flexDirection: 'row',
  },
  xbutton: {
    left: '300%',
    top: '5%',
  },
  decisions: {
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
    marginTop: 80 * scale,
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
    fontSize: 11 * scale,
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
  fingerprintIcoCenter: {
    width: 110 * scale,
    height: 125 * scale,
    alignSelf: 'center',
  },
  imageContainer: {
    marginTop: '35%',
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    width: '60%',
    marginVertical: 60,
    marginHorizontal: 60,
  },
  buttonText: {
    color: colors.charcoal,
    fontSize: 18 * scale,
    fontWeight: '500',
    lineHeight: 21 * scale,
    letterSpacing: 2,
  },
  warningText: {
    textAlign: 'center',
    color: colors.gray,
    fontSize: 8 * scale,
    lineHeight: 18 * scale,
    fontWeight: '300',
  },
  warningTextContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
});
