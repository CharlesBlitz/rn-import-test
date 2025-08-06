import 'react-native-get-random-values';
import {setDashboard} from './setDashboard';
export const doAppleLogin = async () => {
  // Generate secure, random values for state and nonce
  // const rawNonce = uuid();
  // const state = uuid();
  // try {
  //   // Initialize the module
  //   appleAuthAndroid.configure({
  //     // The Service ID you registered with Apple
  //     clientId: 'com.aphid.bot',
  //
  //     // Return URL added to your Apple dev console. We intercept this redirect, but it must still match
  //     // the URL you provided to Apple. It can be an empty route on your backend as it's never called.
  //     redirectUri: 'https://auth.expo.io/@talharehman/bot-mobile',
  //     scope: appleAuthAndroid.Scope.ALL,
  //     responseType: appleAuthAndroid.ResponseType.ALL,
  //     nonce: rawNonce,
  //     state,
  //   });
  //
  //   const response = await appleAuthAndroid.signIn();
  //   if (response) {
  //     const code = response.code; // Present if selected ResponseType.ALL / ResponseType.CODE
  //     const id_token = response.id_token; // Present if selected ResponseType.ALL / ResponseType.ID_TOKEN
  //     const user = response.user; // Present when user first logs in using appleId
  //     const state = response.state; // A copy of the state value that was passed to the initial request.
  //     console.log('Got auth code', code);
  //     console.log('Got id_token', id_token);
  //     console.log('Got user', user);
  //     console.log('Got state', state);
  //     const auth = getAuth();
  //     const provider = new OAuthProvider('apple.com');
  //     provider.addScope('email');
  //     provider.addScope('fullName');
  //     const credential = provider.credential({
  //       idToken: id_token,
  //       rawNonce,
  //     });
  //     //   const credential = FacebookAuthProvider.credential({});
  //     const result = await signInWithCredential(auth, credential);
  //     await setDashboard(result.user.uid);
  //     // await loginWithCredential(credential);
  //     //   navigation.navigate(routes.SIGNIN);
  //   }
  // } catch (error) {
  //   if (error && error.message) {
  //     switch (error.message) {
  //       case appleAuthAndroid.Error.NOT_CONFIGURED:
  //         console.log('appleAuthAndroid not configured yet.');
  //         break;
  //       case appleAuthAndroid.Error.SIGNIN_FAILED:
  //         console.log('Apple signin failed.');
  //         break;
  //       case appleAuthAndroid.Error.SIGNIN_CANCELLED:
  //         console.log('User cancelled Apple signin.');
  //         break;
  //       default:
  //         break;
  //     }
  //   }
  // }
};
