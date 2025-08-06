import {StyleSheet, Dimensions, StatusBar} from 'react-native';

import colors from '../../../../config/colors';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

export default StyleSheet.create({
  link: {
    left: '30%',
    top: '5%',
    color: colors.green,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
