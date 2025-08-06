import {StyleSheet, Dimensions} from 'react-native';

import {scale} from '../../../config/CommonStyles';
import colors from '../../../config/colors';
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

export default StyleSheet.create({
  contentContainer: {
    // paddingHorizontal: 22 * scale,
    flex: 1,
    position: 'relative',
  },
  doubleCardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerContainer: {
    marginBottom: 14 * scale,
    paddingHorizontal: 22 * scale,
  },
  headerTopRow: {
    marginBottom: 18 * scale,
  },
  info: {
    width: 17 * scale,
    height: 17 * scale,
  },
  addButton: {
    backgroundColor: colors.green, // Green color
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    width: 120 * scale,
    height: 40 * scale,
  },
  addButtonText: {
    color: colors.black, // White text
    fontSize: 10,
  },
  headerText: {
    fontSize: 12,
    color: colors.offWhite,
  },
  upgradeToProCard: {
    width: 157 * scale,
    height: 157 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginRight: -40 * scale,
  },
  plusSign: {
    marginTop: 30 * scale,
    marginBottom: 20 * scale,
  },
  annexIcon: {
    marginLeft: 20 * scale,
    marginTop: -10 * scale,
  },
  upgradeToText: {
    marginRight: aspectRatio > 1.6 ? 50 * scale : 35 * scale,
    marginBottom: 0,
  },
  proIcon: {
    marginBottom: 0,
    marginLeft: aspectRatio > 1.6 ? 90 * scale : 20 * scale,
    marginTop: aspectRatio > 1.6 ? -20 * scale : -8 * scale,
  },
  PopoverFirstStyle: {
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    bottom: '-2%',
    left: '15%',
  },
  PopoverSecondStyle: {
    position: 'absolute',
    opacity: 1,
    width: '80%',
    top: 80 * scale,
    left: '-5%',
    zIndex: 2,
  },
});
