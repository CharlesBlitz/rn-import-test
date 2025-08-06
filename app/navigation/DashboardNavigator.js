import React, { useEffect } from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import routes from './routes';
import DashboardDetailsScreen from '../screens/dashboard/DashboardDetailsScreen';
import SettingsNavigator from './SettingsNavigator';

const DashboardStack = createNativeStackNavigator();

function ActivityNavigator() {
  return (
    <DashboardStack.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        animation: 'fade',
      })}
      initialRouteName={routes.DASHBOARD_HOME}>
      <DashboardStack.Screen
        name={routes.DASHBOARD_HOME}
        component={DashboardScreen}
      />
      <DashboardStack.Screen
        name={routes.DASHBOARD_DETAILS}
        component={DashboardDetailsScreen}
      />
      {/*<DashboardStack.Screen*/}
      {/*  name={routes.TRANSACTION_DETAIL}*/}
      {/*  component={TransactionDetailsScreen}*/}
      {/*/>*/}
      <DashboardStack.Screen
        name={routes.SETTINGS}
        component={SettingsNavigator}
      />
    </DashboardStack.Navigator>
  );
}

export default ActivityNavigator;
