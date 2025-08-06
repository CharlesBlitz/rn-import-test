import {StyleSheet, Dimensions} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;
export default StyleSheet.create({
  skipTextContainer: {
    alignSelf: 'flex-end',
    margin: 20,
    position: 'absolute',
    bottom: 5,
    right: 8,
  },
  agreeText: {
    fontSize: 17 * scale,
    color: 'white',
    paddingRight: 10 * scale,
    fontWeight: '400',
  },
  title: {
    marginTop: aspectRatio > 1.6 ? 40 * scale : scale,
    marginBottom: 33 * scale,
    color: colors.green,
    fontSize: 22 * scale,
    textAlign: 'center',
    fontWeight: '700',
  },
  carouselImgContainer2: {
    width: 72 * scale,
    height: 90 * scale,
    alignSelf: 'center',
    marginTop: aspectRatio > 1.6 ? '5%' : '-5%',
  },
  content: {
    paddingBottom: 120 * scale,
    paddingHorizontal: 20 * scale,
  },
  doubleCardContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: aspectRatio > 1.6 ? 34 * scale : scale,
  },
  doubleCardContainer2: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: aspectRatio > 1.6 ? 34 * scale : 20 * scale,
  },
});
