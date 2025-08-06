import React, {useEffect, useContext} from 'react';
import {ToastProvider} from 'react-native-toast-notifications';
import LoadingOverlay from '../components/LoadingOverlay';
import {useAuthentication} from '../utils/hooks/useAuthentication';
import usePushNotifications from '../utils/hooks/usePushNotification';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';
import {useEvent} from '../contexts/EventsProvider';
import {FirestoreAuthContext} from '../contexts/onChangedAuth';
import {useSelector} from 'react-redux';
export default function RootNavigation() {
  const {user, authState} = useAuthentication();
  const userData = useSelector(state => state.userAuth.user);
  const authLoading = useSelector(state => state.userAuth.authLoading);
  // const isAuth = useSelector(state => state.userAuth.isAuth);
  // const { notification } = usePushNotifications(response =>
  //   console.log(response)
  // );

  const {currentUser} = useContext(FirestoreAuthContext);
  const [_event, _type] = useEvent();
  return (
    <ToastProvider>
      {authState || authLoading ? (
        userData ? (
          <AppNavigator />
        ) : (
          <AuthNavigator />
        )
      ) : (
        <LoadingOverlay />
      )}
    </ToastProvider>
  );
}
