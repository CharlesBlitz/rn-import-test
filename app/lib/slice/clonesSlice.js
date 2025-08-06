import {createSlice} from '@reduxjs/toolkit';
import {aIClonesMockData} from './mockData';

const initialState = {
  aIClones: aIClonesMockData,
  loading: false,
  error: null,
};

// Создание среза
export const cloneSlice = createSlice({
  name: 'clones',
  initialState,
  reducers: {
    addClone: (state, action) => {
      state.aIClones.push(action.payload);
    },
    editClone: (state, action) => {
      state.aIClones = state.aIClones.map(clone => {
        if (clone.id === action.payload.id) {
          return action.payload;
        }
        return clone;
      });
    },
    removeClone: (state, action) => {
      state.aIClones = state.aIClones.filter(
        clone => clone.id !== action.payload,
      );
    },
  },
  extraReducers: builder => {},
});

export const {addClone, editClone, removeClone} = cloneSlice.actions;
