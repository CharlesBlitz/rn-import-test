import { StyleSheet, Dimensions } from 'react-native';
import { scale } from '../../../config/CommonStyles';
import colors from '../../../config/colors';

const { height, width } = Dimensions.get('screen');

export default StyleSheet.create({
  bgImageWrapper: {
    zIndex: 20,
    marginBottom: 15 * scale,
  },
  contentContainer: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  mainTitle: {
    color: colors.white,
    fontSize: 25 * scale,
    fontWeight: 'bold',
    marginBottom: 26 * scale,
  },
  optionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16 * scale,
    minHeight: 45 * scale,
  },
  optionText: {
    color: colors.white,
    fontSize: 11 * scale,
    textAlign: 'left',
  },
  proButton: {
    backgroundColor: colors.white,
    paddingVertical: 5 * scale,
    paddingHorizontal: 20 * scale,
    borderRadius: 5 * scale,
    width: 100 * scale,
    alignItems: 'center',
  },
  proButtonText: {
    color: colors.blueLink,
    fontSize: 14 * scale,
  },
  hintStyle: {
    fontSize: 11 * scale,
    color: colors.greyC4,
    alignItems: 'center',
  },
});
