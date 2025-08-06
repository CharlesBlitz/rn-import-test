import {createAsyncThunk} from '@reduxjs/toolkit';
import subscriptionApi from '../api/subscriptionApi';

export const getSubscriptionPlans = createAsyncThunk(
  'subscription/getSubscriptionPlans',
  async (_, thunkAPI) => {
    try {
      const response = await subscriptionApi.getSubscriptionPlans();
      if (response.status === 200) {
        return response.data.result.data;
      }
    } catch (e) {
      return thunkAPI.rejectWithValue(e);
    }
  },
);
