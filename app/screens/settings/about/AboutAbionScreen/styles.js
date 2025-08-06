import {StyleSheet, Dimensions, StatusBar} from 'react-native';

import colors from '../../../../config/colors';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

export default StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontWeight: '400',
    lineHeight: 24,
    fontSize: 16,
  },
  boldText: {
    top: '10%',
    color: colors.white,
    fontWeight: '700',
    lineHeight: 24,
    fontSize: 16,
  },
  link: {
    top: '20%',
    color: colors.blueLink,
    fontWeight: '400',
    lineHeight: 24,
    fontSize: 16,
  },
});
