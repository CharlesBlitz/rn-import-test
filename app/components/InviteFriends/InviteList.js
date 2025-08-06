import React from 'react';
import {Alert, Dimensions, StyleSheet, View} from 'react-native';
import colors from '../../config/colors';
import ActivityItem from './InviteItem';
// import {httpsCallable, getFunctions} from 'firebase/functions';
const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

const InviteList = props => {
  const formatPhoneNumber = phoneNumberString => {
    var cleaned = ('' + phoneNumberString).replace(/\D/g, '');
    var match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      var intlCode = '+1';
      return [intlCode, match[2], match[3], match[4]].join('');
    }
    return null;
  };
  const sendInvite = async res => {
    // let phone = await formatPhoneNumber(res);
    // if (phone) {
    //   const functions = getFunctions();
    const requestParams = {
      phoneNumber: '+12093304876',
      body: 'Aphid is ending the 9 to 5. Download the Aphid app using my link and earn money when your digital AI bots work for you online. [https://www.aphid.com](APHID)',
    };

    // var call = httpsCallable(functions, 'inviteUser');
    // const resInvite = await call(requestParams);
    // console.log('Send', resInvite);
    Alert.alert('Invite', 'Invite sent successfully');
    // } else {
    //   Alert.alert('Invite', 'Phone number is not available');
    // }
  };
  return (
    <View>
      {(props.activityItems || []).map((item, index) => (
        <View key={index}>
          <ActivityItem
            companyName={item?.name}
            imageCheck={item?.imageAvailable}
            imageUrl={item?.image?.uri}
            imageAlready={item?.photoURL}
            // dateOfSale={props.datestring(new Date(item.datetime))}
            logo={'logo'}
            amount={item?.phoneNumbers}
            sendInvite={res => sendInvite(res)}
            already={props?.already}
          />
        </View>
      ))}
    </View>
  );
};

export default InviteList;

const styles = StyleSheet.create({
  flatListContainer: {
    flexGrow: 1,
    backgroundColor: colors.black0A,
    width: screenWidth,
  },
});
