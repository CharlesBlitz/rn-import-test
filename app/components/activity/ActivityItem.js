import React from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import colors from './../../config/colors';
import routes from '../../navigation/routes';
import ActivityCard from './activityCard';
import images from './../../config/images';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

const ActivityItem = props => {
  // const styles = Platform.OS === 'ios' ? stylesIOS : stylesAndroid;

  return props?.dashboard ? (
    <View style={styles.dashboardItem} key={Math.random()}>
      <Pressable
        onPress={() =>
          props.navigation.navigate(routes.TRANSACTION_DETAIL, {
            amount: props.amount,
            date: props.dateOfSale,
            epochTime: props.epochTime,
          })
        }>
        <ActivityCard
          cloneImage={images.nucleusWoman}
          nameOfClone={'Nucleus'}
          cloneDate={props.dateOfSale}
          amountT={props.amount}
          status={'active'}
        />
      </Pressable>
    </View>
  ) : (
    <Pressable
      style={styles.item}
      onPress={() =>
        props.navigation.navigate(routes.TRANSACTION_DETAIL, {
          amount: props.amount,
          date: props.dateOfSale,
          epochTime: props.epochTime,
        })
      }>
      <View style={styles.itemSection1}>
        <View style={styles.transactionInfo}>
          <View style={styles.itemPic}>
            <Image source={images.nucleusWoman} style={styles.aclone} />
          </View>
          <View>
            <Text style={styles.itemName}>{props.companyName}</Text>
            {/* <Text style={styles.itemTransactionDate}>{props.dateOfSale}</Text> */}
          </View>
        </View>
      </View>
      <View style={styles.itemSection2}>
        {props.amount ? (
          <Text style={styles.transactionAmount}>${props.amount}</Text>
        ) : (
          <Text style={styles.transactionAmount}>--</Text>
        )}
      </View>
    </Pressable>
  );
};

export default ActivityItem;

const styles = StyleSheet.create({
  item: {
    justifyContent: 'space-evenly',
    flexDirection: 'row',
    width: screenWidth,
    height: screenHeight / 12,
    marginVertical: 8,
  },
  dashboardItem: {
    justifyContent: 'center',
    width: '50%',
    alignItems: 'center',
    marginBottom: 20,
  },
  itemSection1: {
    // backgroundColor: '#1A1A1A',
    height: screenHeight / 12,
    width: screenWidth / 1.33,
    borderRadius: 10,
    marginLeft: 2,
  },
  itemSection2: {
    // backgroundColor: '#1A1A1A',
    height: screenHeight / 12,
    width: '20%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  itemName: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '400',
    height: 30,
    lineHeight: 21.09,
    top: 10,
  },
  itemTransactionDate: {
    color: colors.darkgrey,
    fontSize: 12,
    fontWeight: '400',
  },
  transactionInfo: {
    flexDirection: 'row',
    color: colors.white,
    paddingVertical: '5%',
  },
  transactionAmount: {
    color: colors.green,
    fontSize: 18,
    fontWeight: '500',
  },
  itemPic: {
    color: colors.white,
    width: 50,
    marginVertical: 2,
    marginHorizontal: 10,
    height: 90,
    top: -10,
  },
  aclone: {
    width: 40,
    height: 55,
  },
});
