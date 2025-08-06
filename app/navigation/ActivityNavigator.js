import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ActivityScreen from '../screens/activity/ActivityScreen';

import routes from './routes';

const ActivityStack = createNativeStackNavigator();

function ActivityNavigator() {
  return (
    <ActivityStack.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        animation: 'fade',
      })}
      initialRouteName={routes.ACTIVITY_HOME}>
      <ActivityStack.Screen
        name={routes.ACTIVITY_HOME}
        component={ActivityScreen}
      />
      {/*<ActivityStack.Screen*/}
      {/*  name={routes.TRANSACTION_DETAIL}*/}
      {/*  component={TransactionDetailsScreen}*/}
      {/*/>*/}
    </ActivityStack.Navigator>
  );
}

export default ActivityNavigator;
