import React, {useState, useEffect} from 'react';
import {Text} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import SettingsButton from '../../../components/settings/SettingsButton';
import ComingModal from '../../../components/general/ComingModal';

import commonStyles from '../../../config/CommonStyles';
import styles from './styles';
import useProfile from '../../../utils/hooks/useProfile';
const NotificationsScreen = () => {
  const navigation = useNavigation();
  const {updateUserProfile, profile} = useProfile();
  const [loading, setLoading] = useState(false);
  const [isComing, setIsComing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [earning, setEarning] = useState(false);
  const [email, setEmail] = useState(false);
  const [sms, setSMS] = useState(false);
  const [activity, setActivity] = useState(false);
  //  useEffect(()=>{
  //   if(earning !=undefined){
  //     updateUserProfile({
  //       earnNotification: earning,
  //     });
  //   }

  //  },[earning])
  const toggleIsComing = () => {
    setIsComing(!isComing);
  };
  useEffect(() => {
    if (profile) {
      setEarning(profile.earnNotification);
    }
  }, [profile]);
  const setPushToken = () => {
    updateUserProfile({
      earnNotification: !earning,
    });
    setEarning(!earning);
  };
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <Content style={commonStyles.container2}>
            <Text style={[commonStyles.maintxtWhiteHeader, styles.headerText]}>
              Notifications
            </Text>
            <SettingsButton
              props={{
                text: 'Earnings',
                toggle: true,
                toggleState: earning,
                action: () => setPushToken(),
              }}
            />
            <SettingsButton
              props={{
                text: 'Email',
                toggle: true,
                toggleState: email,
                // action: () => setEmail(!email)
                action: () => toggleIsComing(),
              }}
            />
            <SettingsButton
              props={{
                text: 'SMS',
                toggle: true,
                toggleState: sms,
                // action: () => setSMS(!sms)
                action: () => toggleIsComing(),
              }}
            />
            <SettingsButton
              props={{
                text: 'Activity',
                toggle: true,
                toggleState: activity,
                // action: () => setActivity(!activity)
                action: () => toggleIsComing(),
              }}
            />
          </Content>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default NotificationsScreen;
