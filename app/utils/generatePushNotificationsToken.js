// import {isDevice} from 'expo-device';
// import {openSettings} from 'expo-linking';
// import {
//   getPermissionsAsync,
//   requestPermissionsAsync,
//   getExpoPushTokenAsync,
// } from 'expo-notifications';
import {Alert} from 'react-native';
// import messaging from '@react-native-firebase/messaging';
const generatePushNotificationsToken = async () => {
  // if (!isDevice) {
  //   throw new Error(
  //     'Sorry, Push Notifications are only supported on physical devices.',
  //   );
  // }
  //
  // const {status: existingStatus} = await getPermissionsAsync();
  //
  // let finalStatus = existingStatus;
  //
  // const authStatus = await messaging().requestPermission();
  // const enabled =
  //   authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
  //   authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  // if (enabled) {
  //   console.log('Authorization status:', authStatus);
  //   // if (Platform.OS === 'ios') {
  //   var token = await messaging().getToken();
  //
  //
  // }
  // return token;
};

export default generatePushNotificationsToken;
