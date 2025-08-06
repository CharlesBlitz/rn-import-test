import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SettingsScreen from '../screens/settings/SettingsScreen';
import AboutScreen from '../screens/settings/about/AboutScreen';
import AboutAbionScreen from '../screens/settings/about/AboutAbionScreen';
import HelpScreen from '../screens/settings/help/HelpScreen';
import InviteScreen from '../screens/settings/InviteScreen';
import NotificationsScreen from '../screens/settings/NotificationsScreen';
import ProfileScreen from '../screens/settings/profile/ProfileScreen';
import SecurityScreen from '../screens/settings/security/SecurityScreen';
import PasswordScreen from '../screens/settings/security/PasswordScreen';
import InviteSms from '../screens/settings/InviteScreen/inviteSms';
import DeleteScreen from '../screens/settings/DeleteAccount';
import FriendsList from '../screens/settings/InviteScreen/inviteSms/FriendsList';

import routes from './routes';
import { Subscription } from '../screens/settings/subscription/Subscription';

const SettingsStack = createNativeStackNavigator();

function SettingsNavigator() {
  return (
    <SettingsStack.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
      })}
      initialRouteName={routes.SETTINGSHOME}>
      <SettingsStack.Screen
        name={routes.SETTINGSHOME}
        component={SettingsScreen}
      />

      <SettingsStack.Screen name={routes.PROFILE} component={ProfileScreen} />

      <SettingsStack.Screen name={routes.INVITE} component={InviteScreen} />
      <SettingsStack.Screen name={routes.INVITE_SMS} component={InviteSms} />
      <SettingsStack.Screen
        name={routes.SUBSCRIPTION}
        component={Subscription}
      />
      <SettingsStack.Screen
        name={routes.FRIENDS_LIST}
        component={FriendsList}
      />
      <SettingsStack.Screen
        name={routes.NOTIFICATIONS}
        component={NotificationsScreen}
      />

      <SettingsStack.Screen name={routes.SECURITY} component={SecurityScreen} />
      <SettingsStack.Screen name={routes.PASSWORD} component={PasswordScreen} />

      <SettingsStack.Screen name={routes.HELP} component={HelpScreen} />
      <SettingsStack.Screen
        name={routes.DeleteAccount}
        component={DeleteScreen}
      />
      <SettingsStack.Screen name={routes.ABOUT} component={AboutScreen} />
      <SettingsStack.Screen
        name={routes.ABOUTABION}
        component={AboutAbionScreen}
      />
    </SettingsStack.Navigator>
  );
}

export default SettingsNavigator;
