import {createSlice} from '@reduxjs/toolkit';
import {getSubscriptionPlans} from '../thunk/subscriptionsThunk';

const initialState = {
  subscriptionPlans: [],
  loading: false,
  error: null,
};

// Создание среза
export const subscriptionsSlice = createSlice({
  name: 'subscriptions',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getSubscriptionPlans.pending, state => {
      state.loading = true;
    });
    builder.addCase(getSubscriptionPlans.fulfilled, (state, action) => {
      state.loading = false;
      state.subscriptionPlans = action.payload;
    });
    builder.addCase(getSubscriptionPlans.rejected, state => {
      state.loading = false;
    });
  },
});

export const {} = subscriptionsSlice.actions;
