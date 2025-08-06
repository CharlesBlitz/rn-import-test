import useAsync from 'react-use/lib/useAsync';
import {useRef, useState} from 'react';
import {Platform} from 'react-native';
// import {
//   addNotificationReceivedListener,
//   addNotificationResponseReceivedListener,
//   AndroidImportance,
//   removeNotificationSubscription,
//   setNotificationChannelAsync,
//   setNotificationHandler,
//   scheduleNotificationAsync,
// } from 'expo-notifications';

// setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: true,
//     shouldSetBadge: true,
//   }),
// });

const usePushNotifications = onTapNotification => {
  const [notification, setNotification] = useState(null);
  const notificationListener = useRef();
  const responseListener = useRef();

  useAsync(async () => {
    // notificationListener.current =
    // addNotificationReceivedListener(setNotification);

    // responseListener.current = addNotificationResponseReceivedListener(
    //   response => onTapNotification?.(response),
    // );

    if (Platform.OS === 'android') {
      // await setNotificationChannelAsync('sound', {
      //   name: 'sound',
      //   importance: AndroidImportance.MAX,
      //   sound: 'notificationsound.wav',
      //   vibrationPattern: [0, 250, 250, 250],
      //   lightColor: '#FF231F7C',
      // });
    }
    // await scheduleNotificationAsync({
    //   content: {
    //     title: "Aphid",
    //     body: 'Your aClone just earned you $5.00',
    //     data: { data: 'goes here' },
    //     sound: 'money.wav',
    //     color: '#FF231F7C'
    //   },
    //   trigger: { seconds: 10, channelId: 'money' }
    // });

    return () => {
      if (notificationListener.current) {
        // removeNotificationSubscription(notificationListener.current);
      }
      if (responseListener.current) {
        // removeNotificationSubscription(responseListener.current);
      }
    };
  });

  return {notification};
};

export default usePushNotifications;
