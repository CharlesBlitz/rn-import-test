import React, {useState, useEffect} from 'react';
import {View, Text, Button} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import LoadingOverlay from '../../../components/LoadingOverlay';
import routes from '../../../navigation/routes';
import styles from './styles';
import images from '../../../config/images';
import colors from '../../../config/colors';
import BackButton from '../../../components/general/BackButton';
import InputField from '../../../components/general/InputFieldSmall';
import BalanceCompanyBox from '../../../components/dashboard/BalanceCompanyBox';
import BalanceAmountBox from '../../../components/dashboard/BalanceAmountBox';
import WithdrawButton from '../../../components/dashboard/WithdrawButton';
import auth from "@react-native-firebase/auth";
import database from "@react-native-firebase/database";

const DashboardDetailsScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [totalEarnings, setTotalEarnings] = useState(0);

  useEffect(() => {
    const currentUser = auth().currentUser;
    const earningsRef = database().ref(`users/${currentUser?.uid}/earnings`);

    earningsRef.on('value', snapshot => {
      if (snapshot.exists()) {
        const values = Object.values(snapshot.val());
        const sum = values.reduce((accumulator, value) => accumulator + value, 0);
        setTotalEarnings(sum);
      }
    });

    return () => {
      earningsRef.off(); // Отписываемся от слушателя при размонтировании компонента
    };
  }, []);

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <Content style={[styles]}>
            <View style={styles.titleContainer}>
              <Text style={styles.earningsTotalText}>Balance Breakdown</Text>
              <Text style={styles.earningsTotal}>
                {'$' + totalEarnings.toFixed(2) + ' '}
              </Text>
              <Text style={styles.currencyText}>USD</Text>
            </View>
            <Text style={styles.earningsSubText}>
              Balance Breakdown is an overview of where your earnings are
              stored. Make a selection to withdraw.
              <Text style={styles.earningsSubTextBold}>
                {' '}
                {'\n'}The minimum withdrawal balance is $20.00 USD.
              </Text>
            </Text>
            <InputField
              style={styles.inputField}
              autoCapitalize="words"
              name="amount"
              placeholder="Enter Amount"
              placeholderTextColor="gray"
              // value={value.name}
              // error={value.errorName}
              // onChangeText={text =>
              //   setValue({ ...value, name: text, errorName: '' })
              // }
            />
            <View style={styles.boxContainer}>
              <BalanceCompanyBox
                text="Aphid"
                icon={images.aphidLogoBlue}
                textColor={colors.white}
              />
              <BalanceAmountBox
                text={'$' + totalEarnings.toFixed(2) + ' '}
                textColor={colors.green}
              />
            </View>
            <WithdrawButton title="Withdraw" />
          </Content>
        </>
      )}
    </Container>
  );
};

export default DashboardDetailsScreen;
