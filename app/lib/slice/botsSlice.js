import {createSlice} from '@reduxjs/toolkit';
import {fetchClones} from '../thunk/botsThunk';

const initialState = {
  clones: [],
  loading: false,
  error: null,
};

// Создание среза
export const botSlice = createSlice({
  name: 'bots',
  initialState,
  reducers: {
    // Вы можете добавить свои редукторы здесь, если необходимо
  },
  extraReducers: builder => {
    builder
      .addCase(fetchClones.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClones.fulfilled, (state, action) => {
        state.loading = false;
        state.clones = action.payload;
      })
      .addCase(fetchClones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
