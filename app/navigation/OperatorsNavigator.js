import routes from './routes';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {OperatorsHome} from '../screens/operators/operatorsHome/OperatorsHome';
import {SummonOperator} from '../screens/operators/summonOperator/SummonOperator';
import {OperatorsHelp} from '../screens/operators/help/OperatorsHelp';
import {WaitingConnectionScreen} from '../screens/operators/waitingConnection/WaitingConnectionScreen';
const OperatorsStack = createNativeStackNavigator();

function OperatorsNavigator() {
  return (
    <OperatorsStack.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        animation: 'fade',
        headerShadowVisible: false,
      })}
      initialRouteName={routes.OPERATORS_HOME}>
      <OperatorsStack.Screen
        name={routes.OPERATORS_HOME}
        component={OperatorsHome}
      />
      <OperatorsStack.Screen
        name={routes.SUMMON_OPERATOR}
        component={SummonOperator}
      />
      <OperatorsStack.Screen
        name={routes.OPERATORS_HELP}
        component={OperatorsHelp}
      />
      <OperatorsStack.Screen
        name={routes.WAITING_CONNECTION}
        component={WaitingConnectionScreen}
      />
      {/*<OperatorsStack.Screen name={routes.PLUGIN} component={PluginScreen} />*/}
      {/*<OperatorsStack.Screen name={routes.WARNING} component={WarningScreen} />*/}
      {/*<OperatorsStack.Screen*/}
      {/*  name={routes.SUCCESS}*/}
      {/*  component={InstallationSuccessScreen}*/}
      {/*/>*/}
    </OperatorsStack.Navigator>
  );
}

export default OperatorsNavigator;
