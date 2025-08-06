/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import '@react-native-firebase/app';
import firebase from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import firestore from '@react-native-firebase/firestore';

const firebaseConfig = {
  // apiKey: 'AIzaSyDKbhPRH6Dl5vjlcZxraxoxiSCoet52w9k',
  apiKey: 'AIzaSyDGu8GoXdxvq5_uyJ5XHoLfssnVUXgLxew',
  authDomain: 'aphid-staging.firebaseapp.com',
  projectId: 'aphid-staging',
  databaseURL: 'https://aphid-staging-default-rtdb.firebaseio.com',
  storageBucket: 'aphid-profile-staging',
  messagingSenderId: '1087066125394',
  appId: '1:1087066125394:web:d067b678f1352855dfdb8b',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const authInstance = firebase.auth();
if (authInstance) {
  console.log(authInstance);
  console.log('Подключение к Firebase прошло успешно');
} else {
  console.log('Не удалось подключиться к Firebase');
}
const firestoreInstance = firestore();

const databaseInstance = database();
export {
  authInstance,
  database,
  firestoreInstance as firestore,
  databaseInstance as rtdb,
};
AppRegistry.registerComponent(appName, () => App);
