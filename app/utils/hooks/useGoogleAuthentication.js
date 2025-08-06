// import * as Google from 'expo-google-app-auth';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import {setDashboard} from './setDashboard';
import { loginWithCredential } from "./useAuthentication";
// import { loginWithCredential } from "./useAuthentication";
// import { loginWithCredential } from "./useAuthentication";
export const GoogleAuthentication = async () => {
  try {
    GoogleSignin.configure({
      webClientId: '1087066125394-2dgg9jirjgq90pcr0pi4l9i42djj39jf.apps.googleusercontent.com',
      iosClientId: '1087066125394-9nstbsq93fmnog3kokc8c3csbbuao48b.apps.googleusercontent.com',
      offlineAccess: false,
    });

     debugger
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    const { idToken } = userInfo;
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);

    const userCredential = await auth().signInWithCredential(googleCredential);

    await setDashboard(userCredential.user.uid);

    return userCredential;
  } catch (error) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      console.log('User cancelled the login flow');
    } else if (error.code === statusCodes.IN_PROGRESS) {
      console.log('Operation (e.g. sign in) is in progress already');
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      console.log('Play services not available or outdated');
    } else {
      console.log('Some other error happened:', error);
    }
    throw error;
  }
};
