import React, {useCallback, useEffect, useState} from 'react';
import RootNavigation from './app/navigation';
import {LogBox} from 'react-native';
import EventsProvider from './app/contexts/EventsProvider';
import AppStateContext from './app/contexts/onChangedAuth';
import SplashScreen from 'react-native-splash-screen';
import {Settings} from 'react-native-fbsdk-next';
import {Provider} from 'react-redux';
import {store} from './app/lib/rootStore';
import auth from '@react-native-firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getStorageName} from './app/helpers/storageName';
import {setToken} from './app/lib/slice/userAuthSlice';
import {getUserByFirebaseId} from './app/lib/thunk/authThunk';

LogBox.ignoreLogs(['timer']);

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  useEffect(() => {
    if (appIsReady) {
      setTimeout(() => {
        SplashScreen.hide();
      }, 1500);
    }
  }, [appIsReady]);

  useEffect(() => {
    Settings.initializeSDK();
    Settings.setAdvertiserTrackingEnabled(true).then(res => console.log(res));
  }, []);

  useEffect(() => {
    const checkAuthState = async () => {
      const currentUser = auth().currentUser; // Получаем текущего пользователя
      if (currentUser) {
        try {
          const idToken = await currentUser.getIdToken(); // Получаем idToken
          if (idToken) {
            store.dispatch(setToken(idToken));
            await AsyncStorage.multiSet([
              [getStorageName.accessToken, idToken],
            ]);
            store.dispatch(
              getUserByFirebaseId({
                firebaseId: currentUser.uid,
              }),
            );
          }
        } catch (error) {
          console.error('Error fetching ID token:', error);
        }
      } else {
        console.log('No user is logged in');
      }
    };

    checkAuthState(); // Проверяем состояние аутентификации при загрузке компонента
  }, []);

  if (!appIsReady) {
    return null; // Display nothing until the app is ready
  }

  return (
    <Provider store={store}>
      {/*<AuthProvider>*/}
      <AppStateContext>
        <EventsProvider>
          <RootNavigation />
        </EventsProvider>
      </AppStateContext>
      {/*</AuthProvider>*/}
    </Provider>
  );
}
