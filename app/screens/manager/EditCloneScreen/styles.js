import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

export default StyleSheet.create({
  content: {
    paddingHorizontal: 20 * scale,
    paddingBottom: 90 * scale,
    paddingTop: 20 * scale,
    alignItems: 'flex-start',
  },

  headerText: {
    fontSize: 14 * scale,
    fontWeight: '900',
    color: colors.green,
    // marginLeft: 20 * scale,
    alignSelf: 'center',
    marginBottom: 20 * scale,
  },
  cloneImage: {
    width: 80 * scale,
    height: 80 * scale,
    marginBottom: 25 * scale,
    alignSelf: 'flex-start',
  },
  descriptionText: {
    fontSize: 12 * scale,
    fontWeight: '400',
    color: colors.white,
    alignSelf: 'center',
    marginBottom: 30 * scale,
    width: '70%',
    textAlign: 'center',
  },
  button: {
    marginTop: 20 * scale,
    backgroundColor: colors.green, // Green color
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30 * scale,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    width: '50%',
    height: 45 * scale,
  },
  buttonText: {
    color: colors.black, // White text
    fontSize: 16 * scale,
    fontWeight: 'bold',
  },
  cancelButtonText: {
    color: colors.white,
    fontSize: 16 * scale,
    fontWeight: 'bold',
  },
});
