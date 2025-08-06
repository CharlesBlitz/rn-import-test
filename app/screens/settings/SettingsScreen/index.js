import React, {useState, useContext} from 'react';
import {Text, Alert, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useAuthentication} from '../../../utils/hooks/useAuthentication';
import generatePushNotificationsToken from '../../../utils/generatePushNotificationsToken';
import useProfile from '../../../utils/hooks/useProfile';
import Container from '../../../components/general/Container';
import LoadingOverlay from '../../../components/LoadingOverlay';
import Content from '../../../components/general/Content';
import ComingModal from '../../../components/general/ComingModal';
import SettingsButton from '../../../components/settings/SettingsButton';
import routes from '../../../navigation/routes';
import commonStyles from '../../../config/CommonStyles';
import {FirestoreAuthContext} from '../../../contexts/onChangedAuth';
import {
  removeStoreDataStorage,
  storeDataStorage,
} from '../../../utils/functions';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import styles from '../profile/ProfileScreen/styles';
import BackButton from '../../../components/general/BackButton';
import {getStorageName} from '../../../helpers/storageName';
import {store} from '../../../lib/rootStore';
import { setIsAuth, setToken, setUser } from '../../../lib/slice/userAuthSlice';
import {useDispatch} from 'react-redux';

// const auth = getAuth();

const SettingsScreen = () => {
  const navigation = useNavigation();
  // const app = getApp();
  // const firestore = getFirestore(app);
  const {user} = useAuthentication();
  const {updateUserProfile} = useProfile();
  const {currentUser, setCurrentUser, signOut} =
    useContext(FirestoreAuthContext);
  const [isComing, setIsComing] = useState(false);
  const dispatch = useDispatch();
  // const isEmulator = DeviceInfo.isEmulator();
  const gotoPage = route => {
    navigation.navigate(route);
  };
  const logOut = async () => {
    await removeStoreDataStorage('auth');
    await removeStoreDataStorage(getStorageName.serviceAuth);
    await removeStoreDataStorage(getStorageName.accessToken)
      .then(res => {
        dispatch(setToken(null));
        dispatch(setUser(null));
        dispatch(setIsAuth(false));
        setCurrentUser({});
        auth().signOut();
      })
      .catch(err => {
        console.log('Error====>', err);
      });
  };

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const [loading, setLoading] = useState(false);

  const handleNotification = async () => {
    if (false) {
      Alert.alert(
        'Error',
        'Sorry, Push Notifications are only supported on physical devices.',
      );
    } else {
      const token = await generatePushNotificationsToken();
      const profileRef = firestore()
        .collection('users')
        .doc(user?.uid)
        .onSnapshot(async doc => {
          if (doc.data() && !doc.data().expoPushToken) {
            await updateUserProfile({expoPushToken: token});
          } else if (doc.data().expoPushToken !== token) {
            Alert.alert(
              'Warning',
              'Did you login into app using another phone?',
              [
                {
                  text: 'No',
                  style: 'cancel',
                },
                {
                  text: 'Yes',
                  onPress: () => {
                    updateUserProfile({expoPushToken: token});
                  },
                },
              ],
            );
          }
        });
    }
    gotoPage(routes.NOTIFICATIONS);
  };

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <View style={styles.bgImageWrapper}>
            <BackButton props={navigation} />
          </View>
          <Content style={commonStyles.container2}>
            {/* <TouchableOpacity style={styles.proIcon} onPress={toggleIsComing}>
            <ProIcoSVG />
          </TouchableOpacity> */}
            <Text style={commonStyles.maintxtWhiteHeader}>Settings</Text>
            <SettingsButton
              props={{
                text: 'Profile',
                action: () => gotoPage(routes.PROFILE),
              }}
            />
            <SettingsButton
              props={{
                text: 'Invite Friends',
                action: () => gotoPage(routes.INVITE),
              }}
            />
            {/* <SettingsButton
          props={{
            text: 'Invite Friends',
            action: this._goToInviteFriends,
          }}
        /> */}
            <SettingsButton
              props={{
                text: 'Notifications',
                action: () => handleNotification(),
              }}
            />
            <SettingsButton
              props={{
                text: 'Wallet',
                //  action: this._goToWallet
              }}
            />
            <SettingsButton
              props={{
                text: 'Subscription Plan',
                action: () => gotoPage(routes.SUBSCRIPTION),
              }}
            />
            <SettingsButton
              props={{
                text: 'Security',
                action: () => gotoPage(routes.SECURITY),
              }}
            />
            <SettingsButton
              props={{
                text: 'Help',
                action: () => gotoPage(routes.HELP),
              }}
            />
            <SettingsButton
              props={{
                text: 'About',
                action: () => gotoPage(routes.ABOUT),
              }}
            />
            <SettingsButton
              props={{
                text: 'Log Out',
                action: () => logOut(),
              }}
            />
          </Content>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};
export default SettingsScreen;
