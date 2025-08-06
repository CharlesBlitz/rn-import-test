import React, {useState} from 'react';
import {Text, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ComingModal from '../../../components/general/ComingModal';

import routes from '../../../navigation/routes';
import styles from './styles';

const ForgotScreen = () => {
  const navigation = useNavigation();
  const [isComing, setIsComing] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <Content style={styles.container}>
            <TouchableOpacity
              style={styles.forgotBtn}
              onPress={() => navigation.navigate(routes.FORGOTPASSWORD)}>
              <Text style={styles.title}>Forgot Password</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.forgotBtn} onPress={toggleIsComing}>
              <Text style={styles.title}>Forgot Email</Text>
            </TouchableOpacity>
            <Text style={styles.alertText}>Can’t remember your email?</Text>
          </Content>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default ForgotScreen;
