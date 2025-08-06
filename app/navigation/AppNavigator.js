import React, {useEffect} from 'react';
import {Dimensions, Platform, StyleSheet, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {
  BottomTabBar,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import colors from '../config/colors';
import NavigationTheme from './NavigationTheme';
// import DashboardScreen from '@screens/dashboard/DashboardScreen';
// import ActivityScreen from '@screens/activity/ActivityScreen';
import ClonesNavigator from './ClonesNavigator';
import ActivityNavigator from './ActivityNavigator';
import DashboardNavigator from './DashboardNavigator';
import NetworkNavigator from './NetworkNavigator';
import DashboardSVG from '../assets/icons/dashboardIco';
import LeafSVG from '../assets/icons/leafIco';
import ManagerSVG from '../assets/icons/managerIco';
import NetworkSVG from '../assets/icons/portIco';
import routes from './routes';
import {scale, scale4} from '../config/CommonStyles';
import {LinearGradient} from 'react-native-linear-gradient';
import OperatorsSVG from '../assets/icons/operators';
import OperatorsNavigator from './OperatorsNavigator';
import {useDispatch, useSelector} from 'react-redux';
import { getUserInfo } from '../lib/thunk/authThunk';

const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

const Tab = createBottomTabNavigator();
const CustomTabBar = props => {
  return (
    <View style={styles.container}>
      <LinearGradient
        style={styles.customTabBar}
        colors={[colors.black0A, colors.gray1A]}
        start={{x: 1, y: 0.2}}
        end={{x: 1, y: 1}}>
        <BottomTabBar {...props} />
      </LinearGradient>
    </View>
  );
};
const AppNavigator = () => {


  return (
    <NavigationContainer theme={NavigationTheme}>
      <Tab.Navigator
        mode="modal"
        sceneContainerStyle={{backgroundColor: 'black'}}
        tabBar={props => <CustomTabBar {...props} />}
        initialRouteName={routes.DASHBOARD}
        screenOptions={({route}) => ({
          headerShown: false,
          tabBarStyle: {
            paddingHorizontal: 10 * scale,
            height:
              aspectRatio > 1.6
                ? Platform.OS === 'ios'
                  ? hp('12%')
                  : hp('11%')
                : 45 * scale,
            paddingBottom:
              Platform.OS === 'ios'
                ? height < 700
                  ? 10 * scale
                  : 27 * scale
                : 10 * scale,

            backgroundColor: 'transparent',
            width: '100%',
            opacity: Platform.OS === 'ios' ? 1 : 0.8,
            position: 'absolute',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            marginLeft: aspectRatio > 1.6 ? 0 : 25 * scale,
            marginRight: aspectRatio > 1.6 ? 0 : -20 * scale,
            borderTopWidth: 0,
          },

          tabBarLabelStyle: {
            fontSize: 10 * scale,
            marginTop: -8 * scale,
            top: aspectRatio > 1.6 ? 0 * scale : 30 * scale,
            left: aspectRatio > 1.6 ? 0 * scale : -28 * scale,
          },
        })}>
        <Tab.Screen
          name={routes.DASHBOARD}
          component={DashboardNavigator}
          options={{
            headerShown: false,
            tabBarIcon: ({focused}) => {
              return (
                <DashboardSVG
                  fill={focused ? colors.green : colors.gray}
                  scale={width < 750 ? scale : scale4}
                />
              );
            },
          }}
        />
        <Tab.Screen
          name={routes.ACTIVITY}
          component={ActivityNavigator}
          options={{
            headerShown: false,
            tabBarIcon: ({focused}) => {
              return (
                <LeafSVG
                  fill={focused ? colors.green : colors.gray}
                  scale={width < 750 ? scale : scale4}
                />
              );
            },
          }}
        />
        <Tab.Screen
          name={routes.MANAGER}
          component={ClonesNavigator}
          options={{
            headerShown: false,
            tabBarIcon: ({focused}) => {
              return (
                <ManagerSVG
                  fill={focused ? colors.green : colors.gray}
                  scale={width < 750 ? scale : scale4}
                />
              );
            },
          }}
        />
        <Tab.Screen
          name={routes.APTERA}
          component={NetworkNavigator}
          options={{
            headerShown: false,
            tabBarIcon: ({focused}) => {
              return (
                <NetworkSVG
                  fill={focused ? colors.green : colors.gray}
                  scale={width < 750 ? scale : scale4}
                />
              );
            },
          }}
        />
        <Tab.Screen
          name={routes.OPERATORS}
          component={OperatorsNavigator}
          options={{
            headerShown: false,
            tabBarIcon: ({focused}) => {
              return (
                <OperatorsSVG
                  fill={focused ? colors.green : colors.gray}
                  scale={width < 750 ? scale : scale4}
                />
              );
            },
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
export default AppNavigator;
const styles = StyleSheet.create({
  container: {
    borderTopWidth: 0.1 * scale,
    borderTopColor: colors.charcoal,
  },
  customTabBar: {
    // flexDirection: 'row',
    height:
      Platform.OS === 'ios'
        ? aspectRatio > 1.6
          ? 90 * scale
          : 55 * scale
        : hp('11%'),
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 10 * scale,
  },
});
