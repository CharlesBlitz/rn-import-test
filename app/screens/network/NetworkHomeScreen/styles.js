import {StyleSheet, Dimensions} from 'react-native';

import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';

const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

export default StyleSheet.create({
  topNavContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20 * scale,
    marginBottom: 35 * scale,
    marginTop: 11 * scale,
  },
  searchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20 * scale,
    marginBottom: 35 * scale,
    marginTop: 11 * scale,
    width: '100%',
    height: 40 * scale,
    // backgroundColor: colors.white,
  },
  searchInput: {
    width: width - 80 * scale,
    height: '100%',
    paddingHorizontal: 15,
  },
  searchBar: {
    height: 40 * scale,
    paddingHorizontal: 20 * scale,
    marginRight: 15 * scale,
    justifyContent: 'center',
    width: width,
  },
  content: {
    paddingBottom: 120 * scale,
    paddingHorizontal: 20 * scale,
  },
  categoryText: {
    color: colors.white,
    fontSize: 12 * scale,
    fontWeight: '300',
  },
  categoryText2: {
    color: colors.white,
    fontSize: 12 * scale,
    fontWeight: '300',
    lineHeight: 18 * scale,
    marginTop: 56 * scale,
  },
  button: {
    marginTop: 24 * scale,
  },
  doubleCardContainer: {
    // flexDirection: 'row',
    // flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filter: {
    height: 28 * scale,
    width: 36 * scale,
  },
  popoverStyleFirst: {
    position: 'absolute',
    width: '100%',
    bottom: 0,
    left: aspectRatio > 1.6 ? 18 : '12%',
  },
  popoverStyle: {
    position: 'absolute',
    zIndex: 1,
    left: 50,
    width: '100%',
    top: 120 * scale,
  },
  row: {
    justifyContent: 'space-between',
    width: '100%',
  },
  loadingImg: {
    width: 56 * scale,
    height: 56 * scale,
    alignSelf: 'center',
  },
  loadingFooter: {
    height: 76 * scale,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
