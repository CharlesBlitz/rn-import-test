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
import {
  removeStoreDataStorage,
  storeDataStorage,
} from '../../../utils/functions';
import auth from "@react-native-firebase/auth";
const ReactivateScreen = () => {
  const navigation = useNavigation();
  const {updateUserProfile, validUsername} = useProfile();
  const [isComing, setIsComing] = useState(false);
  const {currentUser, setCurrentUser} = useContext(FirestoreAuthContext);
  // const auth = getAuth();
  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    Alert.alert('Warning', 'Are you sure you want to activate your account?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => reactivateAccount(),
      },
    ]);
  };
  const reactivateAccount = async () => {
    await updateUserProfile({
      deleteArchive: '',
    });
    await storeDataStorage('auth', true);
    setCurrentUser({...auth().currentUser, phoneNumber: 'Verified'});
  };
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <View style={commonStyles.container2}>
            <View>
              <Text style={styles.Header}>Reactivate Account</Text>

              <Text style={styles.text}>
                Our records show that your account was previously deleted. You
                have 14 days from the time you deleted the account to recover
                it. Do you wish to reactivate your Aphid account?
              </Text>
            </View>
            <Button
              color={'primary'}
              title="Reactivate"
              onPress={handleSubmit}
              commonStyles={styles.submitBtn}
              textStyles={styles.btnText}
            />
          </View>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};
export default ReactivateScreen;
