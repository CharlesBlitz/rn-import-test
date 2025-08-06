import React, {useEffect} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ClonesHomeScreen from '../screens/manager/ManagerScreen';
import AddCloneScreen from '../screens/manager/AddCloneScreen';
import PluginScreen from '../screens/network/PluginScreen';
import WebViewScreen from '../screens/manager//WebViewScreen';
import routes from './routes';
import {fetchClones} from '../lib/thunk/botsThunk';
import {useDispatch} from 'react-redux';
import {CloneDetailsScreen} from '../screens/manager/CloneDetails/CloneDetailsScreen';
import EditCloneScreen from '../screens/manager/EditCloneScreen';
import {CloneChatHistory} from '../screens/manager/ChatHistory/CloneChatHistory';

const ClonesStack = createNativeStackNavigator();

function ClonesNavigator() {
  const dispatch = useDispatch();

  useEffect(() => {
    // dispatch(fetchInstalledTools());
    dispatch(fetchClones());
  });

  return (
    <ClonesStack.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        animation: 'fade',
      })}
      initialRouteName={routes.MANAGERHOME}>
      <ClonesStack.Screen
        name={routes.MANAGERHOME}
        component={ClonesHomeScreen}
      />
      <ClonesStack.Screen
        name={routes.CLONEDETAILS}
        component={CloneDetailsScreen}
      />
      <ClonesStack.Screen name={routes.ADDCLONE} component={AddCloneScreen} />
      <ClonesStack.Screen name={routes.EDITCLONE} component={EditCloneScreen} />
      <ClonesStack.Screen
        name={routes.CHAT_HISTORY}
        component={CloneChatHistory}
      />

      {/*<ClonesStack.Screen*/}
      {/*  name={routes.CLONENUCLEUS}*/}
      {/*  component={CloneScreenNucleus}*/}
      {/*/>*/}
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.CLONEREMOVE}*/}
      {/*  component={CloneScreenRemove}*/}
      {/*/>*/}
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.CLONECOMMAS}*/}
      {/*  component={CloneCommasScreen}*/}
      {/*/>*/}
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.POWERSUCCESS}*/}
      {/*  component={PowerSuccessScreen}*/}
      {/*/>*/}
      <ClonesStack.Screen name={routes.WEBVIEW} component={WebViewScreen} />

      <ClonesStack.Screen name={routes.PLUGIN} component={PluginScreen} />
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.DETAILS}*/}
      {/*  component={ToolDetailsScreen}*/}
      {/*/>*/}
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.SUPPORTAGENT}*/}
      {/*  component={SupportAgentScreen}*/}
      {/*/>*/}
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.EXCHANGE_HOME}*/}
      {/*  component={ExchangesScreen}*/}
      {/*/>*/}
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.EXCHANGE_3COMMAS}*/}
      {/*  component={Exchange3CommasScreen}*/}
      {/*/>*/}
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.REMOVE_EXCHANGE}*/}
      {/*  component={RemoveExchangeScreen}*/}
      {/*/>*/}
      {/*<ClonesStack.Screen*/}
      {/*  name={routes.BALANCE_BREAK_DOWN}*/}
      {/*  component={BalanceBreakDownScreen}*/}
      {/*/>*/}
    </ClonesStack.Navigator>
  );
}

export default ClonesNavigator;
