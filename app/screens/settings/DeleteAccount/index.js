import React, {useState, useContext} from 'react';
import {Text, Linking, View, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {getAuth, signOut} from 'firebase/auth';
import Container from '../../../components/general/Container';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ComingModal from '../../../components/general/ComingModal';
import SettingsButton from '../../../components/settings/SettingsButton';
import BackButton from '../../../components/general/BackButton';
import routes from '../../../navigation/routes';
import commonStyles from '../../../config/CommonStyles';
import styles from './styles';
import Button from '../../../components/general/Button';
import useProfile from '../../../utils/hooks/useProfile';
import AphidTextLogoWhiteSVG from '../../../assets/icons/aphidTextLogoWhite';
import colors from '../../../config/colors';
import {FirestoreAuthContext} from '../../../contexts/onChangedAuth';
import {removeStoreDataStorage, getDataStorage} from '../../../utils/functions';

const DeleteScreen = () => {
  const navigation = useNavigation();
  const {updateUserProfile, validUsername} = useProfile();
  const [isComing, setIsComing] = useState(false);
  const {currentUser, setCurrentUser} = useContext(FirestoreAuthContext);
  const auth = getAuth();
  const toggleIsComing = () => {
    setIsComing(!isComing);
  };
  const logOut = async () => {
    console.log('Data1234====>');
    let data = getDataStorage('auth');

    await removeStoreDataStorage('auth')
      .then(res => {
        setCurrentUser({});
        signOut(auth);
      })
      .catch(err => {
        console.log('Error====>', err);
      });
  };
  const gotoPage = route => {
    navigation.navigate(route);
  };

  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    Alert.alert('Warning', 'Are you sure you want to delete account?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => deleteAccount(),
      },
    ]);
  };
  const deleteAccount = async () => {
    var todayDate = new Date();
    console.log('DSAdas');
    await updateUserProfile({
      deleteArchive: todayDate
        .setDate(todayDate.getDate() + 14)
        .toLocaleString(),
    });
    console.log('DSAdas1s');
    await logOut();
  };
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <View style={commonStyles.container2}>
            <View style={{marginTop: 50}}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.maintxtWhiteHeader}>Delete Account</Text>
                <AphidTextLogoWhiteSVG />
              </View>
              <Text style={styles.Header}>We hate to you see you go!</Text>
              {/* <SettingsButton
              props={{
                text: 'Learn More',
                action: () => Linking.openURL('https://www.aphid.com/company')
              }}
            /> */}
              {/* <SettingsButton
              props={{
                text: 'About aBion',
                action: () => gotoPage(routes.ABOUTABION)
              }}
            /> */}
              <Text style={styles.deleteText}>
                Are you sure you want to delete your account?
              </Text>
              <Text style={styles.text}>
                Once you delete your account, all of your settings and
                parameters will be lost. You will only be able to delete your
                account after your withdraw-able balance is $0 USD. You will
                have 14 days to reactivate your account.{' '}
              </Text>
            </View>
            <Button
              color={'yellow'}
              title="Pause Subscription"
              // onPress={handleSubmit}
              commonStyles={styles.submitBtn}
              textStyles={styles.btnText}
            />
            <View style={{marginTop: 20}}>
              <Button
                title="Delete Account"
                color={'redFF'}
                onPress={handleSubmit}
                textStyles={styles.btnDeleteText}
              />
            </View>
          </View>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};
export default DeleteScreen;
