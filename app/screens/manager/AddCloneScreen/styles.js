import {StyleSheet} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

export default StyleSheet.create({
  content: {
    paddingHorizontal: 20 * scale,
    paddingBottom: 90 * scale,
    paddingTop: 20 * scale,
    alignItems: 'center',
  },

  headerText: {
    fontSize: 14 * scale,
    fontWeight: '900',
    color: colors.green,
    // marginLeft: 20 * scale,
    alignSelf: 'center',
    marginBottom: 50 * scale,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 30 * scale,
  },
  // cloneImage: {
  //   width: 200 * scale,
  //   height: 200 * scale,
  //   marginBottom: 25 * scale,
  // },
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
    marginTop: 50 * scale,
    // backgroundColor: colors.green, // Green color
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    width: '50%',
    height: 60 * scale,
  },
  buttonText: {
    color: colors.black, // White text
    fontSize: 16 * scale,
    fontWeight: 'bold',
  },
  createAvatarButton: {
    marginTop: 50 * scale,
    backgroundColor: colors.green, // Green color
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    width: '70%',
    height: 60 * scale,
  },
  proButton: {
    width: 50 * scale,
    height: 25 * scale,
    borderRadius: 5 * scale,
    backgroundColor: colors.white,
    position: 'absolute',
    right: -10 * scale,
    bottom: 15 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 104,
    height: 104,
    borderRadius: 100,
    marginBottom: 20,
  },
});
