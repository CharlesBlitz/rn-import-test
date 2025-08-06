import React, {useState, useRef, useEffect, memo} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Animated} from 'react-native';
import {useSelector} from 'react-redux';
import colors from '../../../config/colors';
import {Tick} from '../../../assets/icons/Tick';
import {scale} from '../../../config/CommonStyles';

const SubscriptionCard = ({plan, isActive, onPress}) => {
  const userPlan = useSelector(state => state.userAuth.user.user_plan);
  const [expanded, setExpanded] = useState(isActive);
  const heightAnim = useRef(new Animated.Value(expanded ? 150 : 80)).current;
  const planType = plan.plan_name.includes('Annual') ? 'year' : 'month';
  const planPrice = parseFloat(plan.price).toFixed(2);

  useEffect(() => {
    Animated.timing(heightAnim, {
      toValue: expanded ? 150 : 80,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [expanded, heightAnim]);

  useEffect(() => {
    setExpanded(isActive);
  }, [isActive]);

  return (
    <Animated.View style={[styles.card, {height: heightAnim}]}>
      <TouchableOpacity
        onPress={() => {
          onPress();
          setExpanded(!expanded);
        }}
        style={styles.touchable}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}>
          <View
            style={{
              alignSelf: 'flex-start',
              flexDirection: 'row',
              alignItems: 'center',
              flexWrap: 'wrap',
              width: '90%',
            }}>
            <Text style={styles.planName}>{plan.plan_name}</Text>
            {plan.plan_name !== 'Basic' && (
              <View style={styles.proButton}>
                <Text style={styles.proButtonText}>PRO</Text>
              </View>
            )}
            {userPlan?.active_subscription_plan === plan.id && (
              <Text style={styles.activePlanText}>(Current Plan)</Text>
            )}
          </View>
          {isActive && <Tick />}
        </View>
        {plan.price > 0 ? (
          <Text style={styles.price}>${`${planPrice} / ${planType}`}</Text>
        ) : (
          <Text style={styles.price}>Free</Text>
        )}
        {expanded && (
          <View style={styles.extraInfo}>
            <Text style={styles.description}>{plan.desc}</Text>
            <Text style={styles.limit}>Bots Limit: {plan.bots_limit}</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

export default memo(SubscriptionCard); // Обернули компонент в React.memo

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.black,
    borderRadius: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: colors.gray97,
    overflow: 'hidden',
  },
  touchable: {
    padding: 20,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 5,
    color: colors.white,
  },
  price: {
    fontSize: 16,
    color: colors.gray97,
  },
  extraInfo: {
    marginTop: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  limit: {
    fontSize: 14,
    color: '#666',
  },
  proButton: {
    backgroundColor: colors.white,
    paddingVertical: 2 * scale,
    paddingHorizontal: 6 * scale,
    borderRadius: 5 * scale,
    width: 40 * scale,
    height: 20 * scale,
    alignItems: 'center',
    marginRight: 5 * scale,
  },
  proButtonText: {
    color: colors.blueLink,
    fontSize: 12 * scale,
  },
  activePlanText: {
    color: colors.gray97,
    fontSize: 12 * scale,
    // marginLeft: 5 * scale,
  },
});
