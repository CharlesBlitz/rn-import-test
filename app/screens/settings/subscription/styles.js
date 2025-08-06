import {StyleSheet} from 'react-native';

import {scale} from '../../../config/CommonStyles';
import colors from '../../../config/colors';

export default StyleSheet.create({
  backBtn: {
    marginTop: 0 * scale,
    marginLeft: -10 * scale,
    margin: -15 * scale,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15 * scale,
    marginBottom: 15 * scale,
    // marginLeft: 15 * scale,
    // marginRight: 15 * scale,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 109 * scale,
  },
  headerText: {
    fontSize: 14 * scale,
    color: colors.white,
  },
  planOption: {
    fontSize: 14 * scale,
    color: colors.white,
  },
  containerStyle: {
    width: 79 * scale,
    height: 24 * scale,
    borderRadius: 12 * scale,
    backgroundColor: colors.tabIconDefault,
    padding: 2 * scale,
    transform: [{scale: 0.7}],
    alignSelf: 'flex-end',
    marginRight: 10 * scale,
  },
  circleStyle: {
    width: 20 * scale,
    height: 20 * scale,
    borderRadius: 13 * scale,
    backgroundColor: 'white',
    opacity: 1,
  },
  descriptionText: {
    fontSize: 16 * scale,
    color: colors.greyC4,
  },
});
