import React from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import colors from '../../config/colors';
import AphidIcoSVG from '../../assets/icons/aphidIco';
import images from '../../config/images';
import GradientBox from '../general/GradientBox';
import {scale} from '../../config/CommonStyles';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

const ActivityItem = props => {
  // const styles = Platform.OS === 'ios' ? stylesIOS : stylesAndroid;

  return (
    <Pressable
      style={styles.item}
      onPress={() =>
        props.state == props.check
          ? props.setState(null)
          : props.setState(props.check)
      }>
      <GradientBox
        style={[
          styles.itemSection1,
          {height: props.state == props.check ? 150 * scale : 60 * scale},
        ]}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: props.state == props.check ? 'flex-start' : 'center',
            width: '100%',
            height: props.state == props.check ? 150 * scale : 60 * scale,
            marginHorizontal: 15,
          }}>
          <View>
            <View
              style={{
                flexDirection: 'row',
                height: 60 * scale,
                alignItems: 'center',
              }}>
              {props.logo == 'aphid' ? (
                <AphidIcoSVG style={styles.itemPic2} />
              ) : (
                <Image source={images[props.logo]} style={styles.itemPic} />
              )}

              <View>
                <Text style={styles.itemName}>{props.companyName}</Text>
              </View>
            </View>
            {props.state == props.check && (
              <Text
                style={{marginTop: 35 * scale, marginHorizontal: 10 * scale}}>
                <Text style={styles.gotoItem}>Go to</Text>
                <Text style={styles.gotoItemBlue}>
                  {' '}
                  {props.companyName}.com
                </Text>
              </Text>
            )}
          </View>
        </View>
      </GradientBox>
      <GradientBox style={styles.itemSection2}>
        {props.amount ? (
          <Text style={styles.transactionAmount}>${props.amount}</Text>
        ) : (
          <Text style={styles.transactionAmount}>--</Text>
        )}
      </GradientBox>
    </Pressable>
  );
};

export default ActivityItem;

const styles = StyleSheet.create({
  item: {
    justifyContent: 'space-evenly',
    flexDirection: 'row',
    // width: screenWidth,
    // height: screenHeight / 12,
    marginVertical: 8,
  },
  dashboardItem: {
    justifyContent: 'center',
    width: '50%',
    alignItems: 'center',
    marginBottom: 20,
  },
  gotoItem: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '400',
    marginLeft: 10,
    lineHeight: 21.09,
    marginTop: 30 * scale,
  },
  gotoItemBlue: {
    color: colors.blueLink,
    fontSize: 14,
    fontWeight: '400',
    marginLeft: 10,
    lineHeight: 21.09,
    marginTop: 30 * scale,
  },
  itemSection1: {
    // backgroundColor: 'red',

    width: '75%',
    borderRadius: 10,
    marginLeft: 2,
  },
  itemSection2: {
    // backgroundColor: '#1A1A1A',
    // height: screenHeight / 12,
    height: 60 * scale,
    width: '25%',
    marginLeft: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  itemPic: {
    color: colors.white,
    width: 30,
    // marginVertical: 2,
    height: 30,
  },
  itemPic2: {
    color: colors.white,
    width: 45,
    position: 'relative',

    alignItems: 'center',
    marginTop: 10,
    marginRight: -10,
    marginLeft: -5,
    height: 45,
  },
  itemName: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '400',
    marginLeft: 10,
    lineHeight: 21.09,
  },
  itemTransactionDate: {
    color: colors.darkgrey,
    fontSize: 12,
    fontWeight: '400',
  },
  transactionInfo: {
    flexDirection: 'row',
    color: colors.white,
    alignItems: 'center',

    // height:60
    paddingVertical: '5%',
  },
  transactionAmount: {
    color: colors.green,
    fontSize: 15,
    fontWeight: '500',
  },
});
