import {StyleSheet, Platform, Dimensions} from 'react-native';
import colors from '../../../../config/colors';
import {scale, ScreenWidth} from '../../../../config/CommonStyles';
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;
export default StyleSheet.create({
  bgImageWrapper: {
    paddingTop: 10 * scale,
    zIndex: 20,
  },
  backBtn: {
    position: 'absolute',
    top: 40 * scale,
    left: 20 * scale,
    zIndex: 20,
  },
  containerStyle: {
    width: aspectRatio > 1.6 ? '100%' : '75%',
  },
  // bgImage: {
  //   height: Platform.OS === 'ios' ? 257 * scale : 240 * scale,
  //   width: '100%'
  // },
  content: {
    // marginTop: Platform.OS === 'ios' ? 270 * scale : 257 * scale ,
    marginTop: Platform.OS === 'ios' ? 15 * scale : 15 * scale,
    paddingBottom: 100 * scale,
  },
  userInfoContainer: {
    paddingHorizontal: 20 * scale,
    // backgroundColor: colors.white,
  },
  profileHeaderContainer: {
    flexDirection: 'row',
    marginTop: 30 * scale,
    alignItems: 'center',
    bottom: 30,
    right: 5,
    justifyContent: 'space-between',
    alignSelf: 'center',
    position: 'relative',
    // width: '50%',
    // backgroundColor: colors.white,
    // alignSelf: 'flex-start',
  },
  userProfilePic: {
    height: 60 * scale,
    width: 60 * scale,
    borderRadius: 30 * scale,
    marginRight: 18 * scale,
  },
  editBtnContainer: {
    position: 'absolute',
    // right: 10,
    left: 170,
    top: 10,
    // marginLeft:15,
    // bottom: 10 * scale,
  },
  editButton: {
    color: colors.white,
    fontSize: 18 * scale,
    fontWeight: '400',
  },
  cancelButton: {
    color: colors.white,
    fontSize: 13 * scale,
    fontWeight: '400',
    paddingTop: 10,
  },
  profileContent: {
    position: 'relative',
    // marginBottom: 30 * scale,
    bottom: 10,
    alignItems: 'center',
  },
  fingerprintIco: {
    width: 36 * scale,
    height: 40 * scale,
    position: 'absolute',
    right: 30 * scale,
    top: 70 * scale,
     borderRadius: 30 * scale,
  },
  userName: {
    paddingTop: 0 * scale,
    color: colors.white,
    fontSize: 28 * scale,
    fontWeight: '700',
    width: '70%',
    textAlign: 'center',
  },
  userInfo: {
    color: colors.offWhite,
    fontSize: 13 * scale,
    fontWeight: '400',
    paddingTop: 8 * scale,
    width: '70%',
    textAlign: 'center',
  },
  userDescription: {
    color: colors.white,
    fontSize: 12 * scale,
    fontWeight: '400',
    marginTop: 35 * scale,
    lineHeight: 18 * scale,
  },
  // edit profile
  editContent: {
    // bottom: 10,
  },
  nameField: {
    paddingVertical: 10 * scale,
    paddingHorizontal: 16 * scale,
  },
  container: {
    elevation: 2,
    height: 60,
    width: 60,
    marginRight: 18,
    backgroundColor: '#EFEFEF',
    position: 'relative',
    borderRadius: 999,
    overflow: 'hidden',
  },
  uploadBtnContainer: {
    opacity: 0.6,
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: 'lightgrey',
    width: '100%',
    height: '30%',
  },
  uploadBtn: {
    display: 'flex',
    alignItems: 'center',

    //    justifyContent:'center'
  },
  uploadText: {
    fontSize: 10,
  },
});
