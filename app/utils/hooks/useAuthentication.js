import {useState, useEffect, useContext} from 'react';
import auth from '@react-native-firebase/auth';
import {useAuth} from '../../contexts/AuthProvider';
import {useEvent} from '../../contexts/EventsProvider';
import {getDataStorage, storeDataStorage} from '../functions';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {FirestoreAuthContext} from '../../contexts/onChangedAuth';
import appleAuth, {
  appleAuthAndroid,
} from '@invertase/react-native-apple-authentication';
import 'react-native-get-random-values';
import {v4 as uuid} from 'uuid';
import {AccessToken, LoginManager} from 'react-native-fbsdk-next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getStorageName} from '../../helpers/storageName';
import {store} from '../../lib/rootStore';
import {setToken} from '../../lib/slice/userAuthSlice';
import {createNewUser, getUserByFirebaseId} from '../../lib/thunk/authThunk';
import {getUsernameFromEmail} from '../uiHelpers';

export function useAuthentication() {
  const [user, setUser] = useState(null);
  const [authState, setAuthState] = useState(false);
  const [loading] = useAuth();
  const [_event] = useEvent();
  const [lastVerificationTime, setLastVerificationTime] = useState(null);
  const {setCurrentUser} = useContext(FirestoreAuthContext);

  useEffect(() => {
    const sendVerificationEmail = async () => {
      const currentUser = auth().currentUser;
      if (
        currentUser &&
        !currentUser.emailVerified &&
        (!lastVerificationTime || Date.now() - lastVerificationTime > 3600000)
      ) {
        try {
          await currentUser.sendEmailVerification();
          setLastVerificationTime(Date.now());
        } catch (err) {
          console.error('Error sending verification email:', err);
        }
      }
    };

    sendVerificationEmail();
  }, [user?.uid, lastVerificationTime]);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async user => {
      const authData = await getDataStorage('auth');
      setUser(authData ? user : null);
      setAuthState(true);
    });
    return unsubscribe;
  }, [loading]);

  useEffect(() => {
    if (!_event) {
      return;
    }
    const {event, data} = _event;
    if (event) {
      console.log('Received event in the foreground:', event, data);
    }
  }, [_event]);

  // Логика для входа через Google
  const signInWithGoogle = async () => {
    GoogleSignin.configure({
      webClientId:
        '1087066125394-d1b8rshhe081tcb5ioltabcplfa26r4s.apps.googleusercontent.com',
      iosClientId:
        '1087066125394-9nstbsq93fmnog3kokc8c3csbbuao48b.apps.googleusercontent.com',
      offlineAccess: false,
    });

    try {
      const result = await GoogleSignin.hasPlayServices();
      if (!result) {
        throw new Error('Google Play Services not available');
      }

      const userInfo = await GoogleSignin.signIn();
      const {idToken} = userInfo;
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      const userCredential = await auth().signInWithCredential(
        googleCredential,
      );

      // Сначала сохраняем токен в AsyncStorage
      const token = await userCredential.user.getIdToken();
      await AsyncStorage.multiSet([[getStorageName.accessToken, token]]);

      // После успешного сохранения токена вызываем обработку входа
      await handleSignInSuccess(userCredential, token);
      return userCredential;
    } catch (error) {
      handleGoogleSignInError(error);
      throw error;
    }
  };

  // Логика для входа через Apple
  const signInWithApple = async () => {
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      const {identityToken, nonce} = appleAuthRequestResponse;

      if (!identityToken) {
        throw new Error('Apple Sign-In failed - no identity token returned');
      }

      const appleCredential = auth.AppleAuthProvider.credential(
        identityToken,
        nonce,
      );
      const userCredential = await auth().signInWithCredential(appleCredential);

      // Сохраняем токен
      const token = await userCredential.user.getIdToken();
      await AsyncStorage.multiSet([[getStorageName.accessToken, token]]);

      // Обрабатываем успешный вход
      await handleSignInSuccess(userCredential, token);
      return userCredential;
    } catch (error) {
      console.error('Error during Apple Sign-In:', error);
      throw error;
    }
  };

  const doAppleLoginWithAndroid = async () => {
    const rawNonce = uuid();
    const state = uuid();

    try {
      appleAuthAndroid.configure({
        clientId: 'com.aphid.web.service',
        redirectUri: 'https://control.aphid.com/signup',
        scope: appleAuthAndroid.Scope.ALL,
        responseType: appleAuthAndroid.ResponseType.ALL,
        nonce: rawNonce,
        state,
      });

      const response = await appleAuthAndroid.signIn();
      if (response) {
        const id_token = response.id_token;
        const appleCredential = auth.AppleAuthProvider.credential(
          id_token,
          rawNonce,
        );
        const userCredential = await auth().signInWithCredential(
          appleCredential,
        );

        // Сохраняем токен
        const token = await userCredential.user.getIdToken();
        await AsyncStorage.multiSet([[getStorageName.accessToken, token]]);

        // Обрабатываем успешный вход
        await handleSignInSuccess(userCredential, token);
        return userCredential;
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  // Логика для входа через Facebook
  const signInWithFacebook = async () => {
    try {
      const result = await LoginManager.logInWithPermissions([
        'public_profile',
        'email',
      ]);
      if (result.isCancelled) {
        throw new Error('User cancelled the login process');
      }
      const data = await AccessToken.getCurrentAccessToken();
      if (!data) {
        throw new Error('Something went wrong obtaining access token');
      }
      const facebookCredential = auth.FacebookAuthProvider.credential(
        data.accessToken,
      );
      const userCredential = await auth().signInWithCredential(
        facebookCredential,
      );

      // Сохраняем токен
      const token = await userCredential.user.getIdToken();
      await AsyncStorage.multiSet([[getStorageName.accessToken, token]]);

      // Обрабатываем успешный вход
      await handleSignInSuccess(userCredential, token);
      return userCredential;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  // Обработка успешного входа
  const handleSignInSuccess = async (userCredential, token) => {
    try {
      const email = userCredential.user.email;
      const username = getUsernameFromEmail(email);
      const data = {
        full_name: username,
        email,
        username,
        registration_type: getRegistrationType(
          userCredential.additionalUserInfo.providerId,
        ),
        fb_id: userCredential.user.uid,
      };

      const handleSuccess = async () => {
        store.dispatch(setToken(token));
        await storeDataStorage('auth', true); // Сохраняем состояние аутентификации
      };

      const handleError = () => {
        store.dispatch(
          createNewUser({
            data,
            successCallback: handleSuccess,
          }),
        );
      };

      store.dispatch(
        getUserByFirebaseId({
          firebaseId: userCredential.user.uid,
          successCallback: handleSuccess,
          errorCallback: handleError,
        }),
      );

      setUser(userCredential.user);
    } catch (error) {
      console.error('Ошибка во время входа:', error);
      throw error;
    }
  };

  const handleGoogleSignInError = error => {
    switch (error.code) {
      case statusCodes.SIGN_IN_CANCELLED:
        console.log('User cancelled the login flow');
        break;
      case statusCodes.IN_PROGRESS:
        console.log('Operation (e.g. sign in) is in progress already');
        break;
      case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
        console.log('Play services not available or outdated');
        break;
      default:
        console.error('Some other error happened:', error);
    }
  };

  return {
    user,
    authState,
    signInWithGoogle,
    signInWithApple,
    doAppleLoginWithAndroid,
    signInWithFacebook,
  };
}

export async function loginWithCredential(credential) {
  try {
    return await auth().signInWithCredential(credential);
  } catch (error) {
    console.error(error);
    throw error;
  }
}

const getRegistrationType = providerId => {
  switch (providerId) {
    case 'google.com':
      return 2;
    case 'facebook.com':
      return 3;
    case 'apple.com':
      return 4;
    default:
      return 1;
  }
};
