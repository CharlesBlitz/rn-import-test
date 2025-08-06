import {StyleSheet, Dimensions, StatusBar} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

export default StyleSheet.create({
  text: {
    top: '5%',
    color: colors.white,
    fontWeight: '400',
    lineHeight: 24,
    fontSize: 16,
  },
  maintxtWhiteHeader: {
    color: colors.white,
    fontWeight: '400',
    lineHeight: 24,
    fontSize: 16,
    top: '1%',
  },
  Header: {
    color: colors.white,
    fontWeight: 'bold',
    lineHeight: 24,
    fontSize: 22,
    marginTop: 50,
  },
  deleteText: {
    color: colors.white,
    fontWeight: '400',
    lineHeight: 24,
    fontSize: 14,
    marginTop: 20,
  },
  boldText: {
    top: '5%',
    color: colors.white,
    fontWeight: '700',
    lineHeight: 24,
    fontSize: 16,
  },
  submitBtn: {
    marginTop: 50,
    width: '60%',
    alignSelf: 'center',
  },
  btnText: {
    color: colors.black,
    fontWeight: '500',
    lineHeight: 24,
    fontSize: 12,
    textAlign: 'center',
  },
  btnDeleteText: {
    color: colors.white,
    fontWeight: '500',
    lineHeight: 24,
    fontSize: 18,
    textAlign: 'center',
  },
});
