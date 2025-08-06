import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import OnboardingScreen from '../screens/onboarding/OnboardingScreen';
import TermsAndServicesScreen from '../screens/onboarding/TermsAndServicesScreen';
import EULAScreen from '../screens/onboarding/EULAScreen';
import SignInScreen from '../screens/onboarding/SignInScreen';
import SignUpScreen from '../screens/onboarding/SignUpScreen';
import PhoneVerificationScreen from '../screens/onboarding/PhoneVerificationScreen/phoneVerificationScreen';
import WhyaphIDScreen from '../screens/onboarding/WhyaphIDScreen';
import WhyaphIDScreen2 from '../screens/onboarding/WhyaphIDScreen2';
import ForgotScreen from '../screens/onboarding/ForgotScreen';
import ForgotPasswordScreen from '../screens/onboarding/ForgotPasswordScreen';
import ForgotAphidScreen from '../screens/onboarding/ForgotAphidScreen';
import ReactivateScreen from '../screens/onboarding/ReactivateScreen';
import routes from './routes';
import PhoneConfirmScreen from '../screens/onboarding/PhoneVerificationScreen';
const AuthStack = createNativeStackNavigator();

function AuthNavigator() {
  return (
    <NavigationContainer>
      <AuthStack.Navigator
        screenOptions={({route}) => ({
          headerShown: false,
        })}
        initialRouteName={routes.ONBOARDING}>
        <AuthStack.Screen
          name={routes.ONBOARDING}
          component={OnboardingScreen}
        />
        <AuthStack.Screen
          name={routes.TERMS}
          component={TermsAndServicesScreen}
        />
        <AuthStack.Screen name={routes.EULA} component={EULAScreen} />
        <AuthStack.Screen name={routes.WHYAPHID} component={WhyaphIDScreen} />
        <AuthStack.Screen name={routes.WHYAPHID2} component={WhyaphIDScreen2} />
        {/*<AuthStack.Screen name={routes.WHYAPHID2} component={PhoneVerificationScreen} />*/}
        <AuthStack.Screen name={routes.SIGNIN} component={SignInScreen} />
        <AuthStack.Screen name={routes.SIGNUP} component={SignUpScreen} />
        <AuthStack.Screen name={routes.FORGOT} component={ForgotScreen} />
        <AuthStack.Screen
          name={routes.FORGOTPASSWORD}
          component={ForgotPasswordScreen}
        />
        <AuthStack.Screen
          name={routes.PhoneVerification}
          component={PhoneVerificationScreen}
        />
        <AuthStack.Screen
          name={routes.PhoneConfirm}
          component={PhoneConfirmScreen}
        />
        <AuthStack.Screen
          name={routes.ReActivateAccount}
          component={ReactivateScreen}
        />
        <AuthStack.Screen
          name={routes.FORGOTAPHID}
          component={ForgotAphidScreen}
        />
        {/*<AuthStack.Screen*/}
        {/*  name={routes.PhoneNumber}*/}
        {/*  component={PhoneVerificationScreen}*/}
        {/*/>*/}
        {/* <AuthStack.Screen name={routes.APP} component={AppNavigator} /> */}
      </AuthStack.Navigator>
    </NavigationContainer>
  );
}

export default AuthNavigator;
