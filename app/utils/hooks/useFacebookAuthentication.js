// // import * as Facebook from 'expo-facebook';
// import { getAuth, FacebookAuthProvider, signInWithCredential,OAuthProvider } from 'firebase/auth';
// import {Platform} from 'react-native'
// import Constants from 'expo-constants';
// import { setDashboard } from './setDashboard';

// let options = null;
// const rawNonce = Math.random().toString(36).substring(2, 10);
// if (Platform.OS === 'android') {
//   options = {
//     appId: Constants.manifest.extra.facebookAppId
//   }
// }
// else {
//   options = {
//     appId: Constants.manifest.extra.facebookAppId,
//     version: 'v12.0',
//     appName: 'bot-mobile',
//   };
// }
// export const facebookAuth = async () => {
//   try {
//     // await Facebook.initializeAsync(options);
//     // const { type, token} =
//     //   await Facebook.logInWithReadPermissionsAsync({
//     //     permissions: ['public_profile','email'],
//     //   });
//     // if (type === 'success') {
//     //   const auth = getAuth();
//     //   const provider = new OAuthProvider('facebook.com');
//     //   const credential = provider.credential({
//     //    accessToken:token,
//     //     rawNonce
//     //   });
//     // //   const credential = FacebookAuthProvider.credential({});
//     // const result = await  signInWithCredential(auth, credential);
//     // await setDashboard(result.user.uid)
//     // }
//   } catch ({ message }) {
//     alert(`Facebook Login Error: ${message}`);
//   }
//  }
// import { LoginManager, AccessToken } from 'react-native-fbsdk-next';
// import {
//   getAuth,
//   FacebookAuthProvider,
//   signInWithCredential,
//   OAuthProvider
// } from 'firebase/auth';
// import { setDashboard } from './setDashboard';
// const rawNonce = Math.random().toString(36).substring(2, 10);
// export const loginWithFacebook = async () => {
//   try {
//   await  LoginManager.logInWithPermissions(['public_profile']).then(
//       async result => {
//         if (result.isCancelled) {
//           console.log('==> Login cancelled');
//         } else {
//           console.log(
//             '==> Login success with permissions: ' +
//               await AccessToken.getCurrentAccessToken().then(async data => {
//                 console.log(data?.accessToken.toString());
//                 const auth = getAuth();
//                 const provider = new OAuthProvider('facebook.com');
//                 const credential = provider.credential({
//                   accessToken: data?.accessToken.toString(),
//                   rawNonce
//                 });
//                 //const credential = FacebookAuthProvider.credential({});
//                 const result = await signInWithCredential(auth, credential);
//                 console.log('REsult=====>', result);
//                 await setDashboard(result.user.uid);
//
//               })
//           );
//         }
//       }
//     );
//   } catch ({ message }) {
//     alert(`Facebook Login Error: ${message}`);
//   }
// };
