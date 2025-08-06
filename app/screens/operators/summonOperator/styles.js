import {StyleSheet, Platform, Dimensions} from 'react-native';
import {scale} from '../../../config/CommonStyles';
import colors from '../../../config/colors';
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;
export default StyleSheet.create({
  bgImageWrapper: {
    // paddingTop: 10 * scale,
    zIndex: 20,
  },
  content: {
    paddingBottom: 100 * scale,
    paddingTop: '25%',
    zIndex: 10,
    // backgroundColor: 'white',
  },
  mainTitle: {
    fontSize: 25 * scale,
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 6 * scale,
  },
  subTitle: {
    fontSize: 20 * scale,
    color: '#fff',
  },
  contentContainer: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  addButton: {
    backgroundColor: colors.green, // Green color
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 18 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: colors.black, // White text
    fontSize: 16 * scale,
    fontWeight: 'bold',
  },
  textStyle: {
    color: colors.gray97,
    fontSize: 14 * scale,
  },
  buttonStyle: {
    color: colors.blueButton,
    fontSize: 14 * scale,
  },
});
