import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Platform,
  Image,
  TouchableOpacity,
} from 'react-native';
import colors from '../../config/colors';
import images from '../../config/images';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

const InviteItem = props => {
  // const styles = Platform.OS === 'ios' ? stylesIOS : stylesAndroid;
  return (
    <View style={styles.item}>
      <View style={[styles.transactionInfo]}>
        <View style={styles.itemPic}>
          {props.already ? (
            props?.imageAlready ? (
              <Image
                source={{uri: props.imageAlready}}
                style={styles.itemPic}
              />
            ) : (
              <Image
                source={images.inviteProfileAlreadyIco}
                style={styles.itemPic}
              />
            )
          ) : props?.imageCheck ? (
            <Image source={{uri: props.imageUrl}} style={styles.itemPic} />
          ) : (
            <Image
              source={images.inviteProfileInviteIco}
              style={styles.itemPic}
            />
          )}
        </View>
        <View style={{justifyContent: 'center', marginHorizontal: 10}}>
          <Text style={styles.itemName}>{props.companyName}</Text>
          {/* <Text style={styles.itemTransactionDate}>{'13/02/20'}</Text> */}
        </View>
      </View>

      {props.already ? (
        <View style={styles.itemPic}>
          <Image source={images.inviteSmsIco} style={styles.itemPic} />
        </View>
      ) : (
        <TouchableOpacity
          style={styles.itemSection2}
          onPress={() =>
            props?.amount?.length > 0 &&
            props.sendInvite(props?.amount[0]?.number)
          }>
          {props?.amount?.length > 0 ? (
            <Text style={styles.transactionAmount}>
              {props?.amount[0]?.number}
            </Text>
          ) : (
            <Text style={styles.transactionAmount}>--</Text>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default InviteItem;

const styles = StyleSheet.create({
  item: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: screenWidth,
    height: screenHeight / 12,
    marginVertical: 8,
    paddingHorizontal: 20,
  },
  itemSection1: {
    backgroundColor: '#1A1A1A',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginHorizontal: 20,
    width: screenWidth,
    height: screenHeight / 12,
    marginVertical: 8,
  },
  itemSection2: {
    height: screenHeight / 12,
    // width: '20%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  itemPic: {
    // color: colors.white,
    width: 45,
    marginVertical: 2,
    height: 45,
    alignItems: 'center',
  },
  itemName: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '400',
    // height: 30,
    lineHeight: 22,
  },
  itemTransactionDate: {
    color: colors.darkgrey,
    fontSize: 12,
    fontWeight: '400',
  },
  transactionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    color: colors.white,
    // paddingVertical: '5%',
  },
  transactionAmount: {
    color: colors.greenblue,
    fontSize: 16,
    fontWeight: '500',
  },
});
