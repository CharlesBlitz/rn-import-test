import {StyleSheet, Dimensions, StatusBar} from 'react-native';

import {
  scale,
  ScreenWidth,
  ScreenHeight,
} from '../../../../config/CommonStyles';
import colors from '../../../../config/colors';

export default StyleSheet.create({
  noActivity: {
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.white,
    fontSize: 24 * scale,
    fontWeight: '500',
    width: '100%',
    height: ScreenHeight / 1.8,
    textAlign: 'center',
    marginVertical: 10 * scale,
    paddingTop: '40%',
  },
  noActivityContainer: {
    flexGrow: 1,
    backgroundColor: colors.black0A,
    width: ScreenWidth,
  },
  statContainer: {
    display: 'flex',
    alignItems: 'center',
    marginVertical: '5%',
    width: ScreenWidth,
  },
  statContent: {
    paddingHorizontal: 36 * scale,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 15 * scale,
  },
  statBox: {
    width: 128 * scale,
    height: 112 * scale,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hostBox: {
    width: '100%',
  },
  statText: {
    fontSize: 14 * scale,
    lineHeight: 20 * scale,
    color: colors.gray,
    marginTop: 5 * scale,
    textAlign: 'center',
    fontWeight: '500',
  },
  stat: {
    color: 'white',
    fontSize: 28 * scale,
    fontWeight: '700',
    textAlign: 'center',
  },
  buffer: {
    height: '10%',
  },
  topNavContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20 * scale,
    marginBottom: 35 * scale,
    marginTop: 11 * scale,
  },
  searchBar: {
    height: 50 * scale,
    paddingHorizontal: 20 * scale,
    // marginRight: 15 * scale,
    justifyContent: 'center',
  },
  gridInfoContainer: {
    justifyContent: 'space-between',
    width: ScreenWidth,
  },
  gridTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20 * scale,
    marginVertical: 10 * scale,
  },
  gridActivityTitle: {
    fontSize: 22 * scale,
    fontWeight: 'bold',
    color: colors.white,
  },
  seeAllText: {
    fontSize: 13 * scale,
    fontWeight: '500',
    color: colors.blue,
    paddingTop: 5 * scale,
  },
  backBtn: {
    // position: 'absolute',
    marginTop: 40 * scale,
    marginLeft: 20 * scale,
    // zIndex: 1
  },
  SmsText: {
    fontSize: 16 * scale,
    fontWeight: '500',
    color: colors.white,
    marginVertical: 20 * scale,
    marginLeft: 30 * scale,
  },
  containerStyle: {
    paddingTop: 50 * scale,
  },
});
