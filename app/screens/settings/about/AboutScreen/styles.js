import {StyleSheet, Dimensions, StatusBar} from 'react-native';

import colors from '../../../../config/colors';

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
  boldText: {
    top: '5%',
    color: colors.white,
    fontWeight: '700',
    lineHeight: 24,
    fontSize: 16,
  },
});
