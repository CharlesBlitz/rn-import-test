// import React, { useEffect } from "react";
// import { SafeAreaView, Text } from "react-native";

// import messaging from "@react-native-firebase/messaging";

// const generatePushNotificationsToken = () => {
//   const getFCMToken = async () => {
//     try {
//       const token = await messaging().getToken();
//       console.log(token);
//     } catch (e) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getFCMToken();
//   }, []);
//   return (
//     <SafeAreaView>
//       <Text>Firebase Notification tutorial</Text>
//     </SafeAreaView>
//   );
// };

// export default generatePushNotificationsToken;