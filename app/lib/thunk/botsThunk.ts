import {createAsyncThunk} from '@reduxjs/toolkit';
import botsApi from '../api/botsApi';

export const fetchClones = createAsyncThunk('bots/fetchClones', async () => {
  try {
    const response = await botsApi.getClones();
    return response.data;
  } catch (e) {
    console.log('error', e);
  }
});
