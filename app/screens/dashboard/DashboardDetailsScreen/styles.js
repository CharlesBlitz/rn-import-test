import {StyleSheet, Dimensions} from 'react-native';

import {scale, ScreenWidth, scale3} from '../../../config/CommonStyles';
import colors from '../../../config/colors';
import {widthPercentageToDP} from 'react-native-responsive-screen';

// We can use this to make the overlay fill the entire width
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

export default StyleSheet.create({
  content: {
    flex: 1,
    paddingBottom: 200 * scale,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    height: '15%',
    top: '3%',
  },
  earningsTotalText: {
    fontSize: 15 * scale,
    lineHeight: 20,
    fontWeight: '500',
    color: colors.white,
    flexDirection: 'column',
    paddingLeft: '8%',
  },
  earningsTotal: {
    alignSelf: 'flex-start',
    color: 'white',
    fontWeight: '700',
    fontSize: 24 * scale3,
    paddingLeft: '20%',
    top: '-1%',
  },
  currencyText: {
    alignSelf: 'flex-start',
    fontSize: 10 * scale,
    fontWeight: '500',
    color: colors.white,
    left: '20%',
    top: '1%',
  },
  earningsSubText: {
    fontSize: 12 * scale,
    fontWeight: '300',
    color: colors.gray,
    height: '30%',
    lineHeight: 18,
    paddingLeft: '8%',
    paddingRight: '10%',
  },
  earningsSubTextBold: {
    fontSize: 12 * scale,
    fontWeight: '400',
    color: colors.gray,
    height: '30%',
    lineHeight: 18,
    paddingLeft: '8%',
    paddingRight: '10%',
  },
  inputField: {
    paddingVertical: 12 * scale,
  },
  boxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '10%',
    margin: '2%',
    left: '13%',
  },
  withDrawButton: {
    backgroundColor: colors.white,
    color: colors.white,
  },
});
