import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import NetworkHomeScreen from '../screens/network/NetworkHomeScreen';
import WarningScreen from '../screens/network/WarningScreen';
import routes from './routes';
import {InstallationSuccessScreen} from '../screens/network/installationSuccesScreen/InstallationSuccesScreen';
import {ToolDetailsScreen} from '../screens/manager/CloneDetails/ToolDetailsScreen';
import WebViewScreen from '../screens/manager/WebViewScreen';

const NetworkStack = createNativeStackNavigator();

function NetworkNavigator() {
  return (
    <NetworkStack.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        animation: 'fade',
      })}
      initialRouteName={routes.APTERAHOME}>
      <NetworkStack.Screen
        name={routes.APTERAHOME}
        component={NetworkHomeScreen}
      />
      <NetworkStack.Screen name={routes.PLUGIN} component={ToolDetailsScreen} />
      <NetworkStack.Screen name={routes.WARNING} component={WarningScreen} />
      <NetworkStack.Screen
        name={routes.SUCCESS}
        component={InstallationSuccessScreen}
      />
      <NetworkStack.Screen name={routes.WEBVIEW} component={WebViewScreen} />
    </NetworkStack.Navigator>
  );
}

export default NetworkNavigator;
