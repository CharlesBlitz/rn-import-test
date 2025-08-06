import {StyleSheet} from 'react-native';
import {scale} from '../../../config/CommonStyles';
import colors from '../../../config/colors';
import {addAlphaToColor} from '../../../utils/uiHelpers';

export default StyleSheet.create({
  bgImageWrapper: {
    // paddingTop: 10 * scale,
    zIndex: 20,
  },

  contentContainer: {
    alignSelf: 'center',
    flex: 1,
    flexDirection: 'column',
    width: '90%',
  },
  editButton: {
    alignSelf: 'flex-end',
    marginBottom: 30,
  },
  requestText: {
    color: addAlphaToColor(colors.gray, 0.4),
    fontSize: 14 * scale,
  },
  requestContainer: {
    alignSelf: 'flex-start',
    borderColor: addAlphaToColor(colors.gray, 0.2),
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 40 * scale,
    paddingVertical: 10 * scale,
    paddingHorizontal: 20 * scale,
    marginBottom: 40 * scale,
  },
  subtitle: {
    color: colors.white,
    fontSize: 16 * scale,
    lineHeight: 24 * scale,
    textAlign: 'center',
  },
  subtitleContainer: {
    alignSelf: 'center',
    width: '90%',
    marginBottom: 80 * scale,
  },
  userContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    marginBottom: 80 * scale,
  },
  defaultImageStyle: {
    // aspectRatio: 3 / 3,
    width: 46 * scale,
    height: 46 * scale,
    borderRadius: 23 * scale,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '50%',
    alignSelf: 'center',
    marginBottom: 20 * scale,
  },
  statusText: {
    fontSize: 14 * scale,
    color: colors.gray97,
    marginHorizontal: 5 * scale,
  },
  cancelButton: {
    backgroundColor: colors.gray,
    padding: 15 * scale,
    borderRadius: 24 * scale,
    width: 120 * scale,
    alignItems: 'center',
    alignSelf: 'center',
  },
  cancelButtonText: {
    color: colors.black,
    fontSize: 16 * scale,
  },
});
