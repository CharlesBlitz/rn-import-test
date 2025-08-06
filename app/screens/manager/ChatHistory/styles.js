import { Dimensions, StyleSheet } from 'react-native';
import colors from '../../../config/colors';
import { scale } from '../../../config/CommonStyles';

const {height, width} = Dimensions.get('screen');

export default StyleSheet.create({
  content: {
    paddingHorizontal: 20 * scale,
    flex: 1,
  },
  contentContainer: {
    marginTop: 15 * scale,
    flexGrow: 1,
  },
  cloneImage: {
    width: 30 * scale,
    height: 30 * scale,
    borderRadius: 15 * scale,
    marginBottom: 10 * scale,
  },
  cloneNameText: {
    fontSize: 14 * scale,
    fontWeight: '600',
    color: colors.green,
    marginBottom: 10 * scale,
  },
  cloneTypeText: {
    fontSize: 13 * scale,
    fontWeight: '400',
    color: colors.white,
  },
  searchLabel: {
    color: colors.gray97,
    fontSize: 11 * scale,
    fontWeight: '400',
    marginBottom: 10 * scale,
  },
  textField: {
    height: 45 * scale,
    width: '100%',
    paddingLeft: 20 * scale,
    color: colors.white,
  },
  dialogsContainer: {
    flex: 1, // Контейнер с карточками должен занимать оставшееся место
    marginTop: 20 * scale, // Отступ сверху для разделения с поиском
  },
  dialogCard: {
    borderRadius: 12 * scale,
    marginVertical: 8 * scale,
    padding: 16 * scale,
  },
  dialogCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatar: {
    width: 40 * scale,
    height: 40 * scale,
    borderRadius: 20 * scale,
    marginRight: 12 * scale,
  },
  textContent: {
    flex: 1,
  },
  name: {
    fontSize: 12 * scale,
    fontWeight: '400',
  },
  title: {
    fontSize: 14 * scale,
    fontWeight: '500',
    marginTop: 7 * scale,
  },
  message: {
    fontSize: 12 * scale,
    fontWeight: '400',
    marginTop: 2 * scale,
  },
  time: {
    alignSelf: 'flex-start',
    fontSize: 10 * scale,
  },
});
