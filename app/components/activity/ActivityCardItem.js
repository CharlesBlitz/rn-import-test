import React from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import colors from './../../config/colors';
import routes from '../../navigation/routes';
import ActivityCard from './activityCard';
import images from './../../config/images';
import {scale} from '../../config/CommonStyles';
import {CustomStatusBar} from '../general/StatusBar';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

export const ActivityCardItem = ({task, index, ...props}) => {
  const getColor = status => {
    switch (status) {
      case 'Completed':
        return colors.green;
      case 'Running':
        return colors.green;
      case 'Idle':
        return colors.gray97;
      default:
        return 'transparent';
    }
  };

  return (
    <TouchableOpacity style={{zIndex: 5}}>
      <View
        style={[
          styles.item,
          {alignSelf: 'center', paddingLeft: '5%'},
          index % 2 === 0 ? styles.even : styles.odd,
        ]}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: '20%',
          }}>
          <Image source={task.toolImage} style={styles.toolImage} />
          <View>
            <Text style={styles.toolName}>{task.toolName}</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.cloneName}>{task.cloneName}</Text>
              <Image source={task.cloneImage} style={styles.cloneImage} />
            </View>
          </View>
        </View>

        <View style={styles.statusContainer}>
          <CustomStatusBar status={task.status} />
          <Text style={styles.statusText}>{task.status}</Text>
        </View>

        <View
          style={{
            ...styles.payoutContainer,
            backgroundColor: getColor(task.status),
          }}>
          <Text
            style={{
              ...styles.payoutText,
              color: task.payout > 0 ? colors.black : colors.gray,
            }}>
            {task.payout > 0 ? `\$ ${task.payout}` : '--'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: screenHeight / 12,
    marginVertical: 8,
  },
  toolImage: {
    width: 22 * scale,
    height: 30 * scale,
    marginRight: 5 * scale,
  },
  toolName: {
    fontSize: 12 * scale,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 3 * scale,
  },
  cloneName: {
    fontSize: 10 * scale,
    fontWeight: '300',
    color: colors.gray,
  },
  cloneImage: {
    width: 13 * scale,
    height: 16 * scale,
  },
  statusContainer: {
    alignItems: 'center',
  },
  statusText: {
    fontSize: 10 * scale,
    fontWeight: '300',
    color: colors.gray,
    marginTop: 4 * scale,
  },
  payoutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: colors.green,
    width: '30%',
    height: '70%',
    justifyContent: 'center',
    // borderBottomStartRadius: 5 * scale,
    borderBottomLeftRadius: 5 * scale,
    borderTopLeftRadius: 5 * scale,
  },
  payoutText: {
    fontSize: 16 * scale,
    fontWeight: 'bold',
    color: colors.black,
  },
  odd: {
    backgroundColor: colors.gray1A,
  },
  even: {
    // backgroundColor: colors.white
  },
});
