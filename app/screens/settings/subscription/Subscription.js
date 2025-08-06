import React, {useState, useEffect, useCallback} from 'react';
import {ScrollView, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';

import Container from '../../../components/general/Container';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ComingModal from '../../../components/general/ComingModal';
import SubscriptionCard from '../../../components/settings/subscriptions/SubscriptionCard';

import commonStyles, {scale} from '../../../config/CommonStyles';
import styles from './styles';
import colors from '../../../config/colors';
import SwitchToggle from 'react-native-switch-toggle';
import {getSubscriptionPlans} from '../../../lib/thunk/subscriptionsThunk';
import AppButton from '../../../components/general/Button';
import {addSubscriptionToUser, getUserInfo} from '../../../lib/thunk/authThunk';

export const Subscription = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const loading = useSelector(state => state.subscriptions.loading);
  const user = useSelector(state => state.userAuth.user);
  const subscriptionLoading = useSelector(
    state => state.userAuth.subscriptionLoading,
  );
  const subscriptionPlans = useSelector(
    state => state.subscriptions.subscriptionPlans,
  );

  const [isComing, setIsComing] = useState(false);
  const [toggleState, setToggleState] = useState('Monthly');
  const [activePlanId, setActivePlanId] = useState(null); // Новое состояние для активного плана

  useEffect(() => {
    dispatch(getSubscriptionPlans());
  }, [dispatch]);

  useEffect(() => {
    if (user && user.id) {
      dispatch(getUserInfo(user.id));
    }
  }, []);

  const toggleIsComing = useCallback(() => {
    setIsComing(prev => !prev);
  }, []);

  const switchPlans = useCallback(() => {
    setToggleState(prev => (prev === 'Monthly' ? 'Annual' : 'Monthly'));
  }, []);

  const filteredSubscriptionPlans = useCallback(
    () =>
      subscriptionPlans.filter(plan => {
        return plan.desc.includes(toggleState) || plan.plan_name === 'Basic';
      }),
    [subscriptionPlans, toggleState],
  )();
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <View style={commonStyles.container2}>
            <View style={{marginBottom: 10}}>
              <SwitchToggle
                containerStyle={styles.containerStyle}
                circleStyle={styles.circleStyle}
                switchOn={toggleState === 'Annual'}
                onPress={switchPlans}
                backgroundColorOff={colors.green}
                backgroundColorOn={colors.green}
                circleColorOff={'white'}
                circleColorOn={'white'}
                duration={180}
              />
              <View style={styles.headerContainer}>
                <Text style={styles.headerText}>Membership Type</Text>
                <View style={styles.planHeader}>
                  <Text
                    style={[
                      styles.headerText,
                      toggleState === 'Monthly' && {color: colors.green},
                    ]}>
                    Monthly
                  </Text>
                  <Text style={styles.headerText}>|</Text>
                  <Text
                    style={[
                      styles.headerText,
                      toggleState === 'Annual' && {color: colors.green},
                    ]}>
                    Annual
                  </Text>
                </View>
              </View>
              <Text style={styles.descriptionText}>
                Click to see plan details
              </Text>
            </View>

            <ScrollView>
              {filteredSubscriptionPlans.map(plan => (
                <SubscriptionCard
                  key={plan.id}
                  plan={plan}
                  isActive={activePlanId === plan.id}
                  onPress={() => setActivePlanId(plan.id)}
                />
              ))}
            </ScrollView>
            <Text
              style={{
                color: colors.gray,
                fontSize: 11 * scale,
                textAlign: 'center',
                marginTop: 10 * scale,
                paddingHorizontal: 22 * scale,
                marginBottom: 10 * scale,
              }}>
              {
                'Plan automatically renews monthly or annually. Prices and features are subject to change'
              }
            </Text>
            <AppButton
              title={'Upgrade'}
              loading={subscriptionLoading}
              disabled={subscriptionLoading}
              onPress={() =>
                dispatch(
                  addSubscriptionToUser({
                    data: {planid: activePlanId, amount: 0, month: 0},
                  }),
                )
              }
            />
          </View>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};
