import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {marketplaceSlice} from './slice/marketplaceSlice';
import {userAuthSlice} from './slice/userAuthSlice';
import {botSlice} from './slice/botsSlice';
import {cloneSlice} from './slice/clonesSlice';
import {subscriptionsSlice} from './slice/subscriptionsSlice';

const rootReducer = combineReducers({
  userAuth: userAuthSlice.reducer,
  subscriptions: subscriptionsSlice.reducer,
  marketplace: marketplaceSlice.reducer,
  bots: botSlice.reducer,
  clones: cloneSlice.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production',
});
