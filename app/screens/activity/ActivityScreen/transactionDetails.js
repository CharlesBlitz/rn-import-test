import React, {useState} from 'react';
import {Text, Linking, View, Image} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../components/general/Container';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ComingModal from '../../../components/general/ComingModal';
import BackButton from '../../../components/general/BackButton';
import commonStyles from '../../../config/CommonStyles';
import styles from './styles';
import images from '../../../config/images';
import moment from 'moment';
const TransactionDetailsScreen = props => {
  const navigation = useNavigation();

  const [isComing, setIsComing] = useState(false);

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const [loading, setLoading] = useState(false);
  function calculateTimeSaved(sum) {
    let hours = Math.floor(sum / 60);
    let minutes = Math.floor(sum % 60);
    let seconds = Math.floor((sum / 60) % 60);

    if (hours < 10) {
      hours = '0' + hours;
    }
    if (minutes < 10) {
      minutes = '0' + minutes;
    }
    if (seconds < 10) {
      seconds = '0' + seconds;
    }
    // setTotalTimeSaved(hours+':'+minutes+':'+seconds);
    return hours + ':' + minutes + ':' + seconds;
  }
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <View style={commonStyles.container2}>
            <Text style={styles.headerText}>
              Activity {'>'} Transaction Details
            </Text>
            <View style={styles.content}>
              <Image source={images.nucleusWoman} style={styles.cloneImage} />

              <Text style={styles.boldText}>Nucleus</Text>
              <View style={{marginTop: 20, alignItems: 'center'}}>
                <Text style={styles.text}>
                  {' '}
                  Earnings:{' '}
                  <Text style={styles.greenText}>
                    ${props.route.params.amount}
                  </Text>
                </Text>
                <Text style={styles.text}>
                  {' '}
                  Host: <Text style={styles.text}>1</Text>
                </Text>
                {/* <Text style={styles.text}> Duration of task: <Text style={styles.text}>{calculateTimeSaved(props.route.params.amount)}</Text></Text>
              <Text style={styles.text}> Time of task: <Text style={styles.text}>{moment(new Date(props.route.params.epochTime / 1000000)).format("hh:mma")}{" PST"}</Text></Text>
              <Text style={styles.text}> Date: <Text style={styles.text}>{props.route.params.date}</Text></Text> */}
                {/* <View style={styles.pluginContainer}>
                <Image source={images.nucleus} style={styles.pluginImage} />
                <Text style={styles.boldTextGreen}> Nucleus</Text>
              </View> */}
              </View>
            </View>
            {/* <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://www.aBion.org')}
                >View Explorer</Text>
                 <Text style={styles.footerText}>{"(CryptoCurrency transactions only)"}</Text> */}
          </View>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};
export default TransactionDetailsScreen;
