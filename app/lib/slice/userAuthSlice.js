import {createSlice} from '@reduxjs/toolkit';
import {
  addSubscriptionToUser,
  createNewUser,
  editUser,
  getUserByFirebaseId,
  getUserInfo,
} from '../thunk/authThunk';

const initialState = {
  authLoading: false,
  subscriptionLoading: false,
  token: null,
  user: null,
  isAuth: false,
};

export const userAuthSlice = createSlice({
  name: 'userAuth',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setIsAuth: (state, action) => {
      state.isAuth = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(getUserByFirebaseId.pending, state => {
      state.authLoading = true;
    });
    builder.addCase(getUserByFirebaseId.fulfilled, (state, action) => {
      state.authLoading = false;
      state.user = action.payload;
      state.isAuth = true;
    });
    builder.addCase(getUserByFirebaseId.rejected, state => {
      state.authLoading = false;
    });
    builder.addCase(getUserInfo.pending, state => {
      state.authLoading = true;
    });
    builder.addCase(getUserInfo.fulfilled, (state, action) => {
      state.authLoading = false;
      state.user = {...state.user, ...action.payload};
      state.isAuth = true;
    });
    builder.addCase(getUserInfo.rejected, state => {
      state.authLoading = false;
    });
    builder.addCase(createNewUser.pending, state => {
      state.authLoading = true;
    });
    builder.addCase(createNewUser.fulfilled, (state, action) => {
      state.authLoading = false;
      state.user = action.payload;
      state.isAuth = true;
    });
    builder.addCase(createNewUser.rejected, state => {
      state.authLoading = false;
    });
    builder.addCase(editUser.pending, state => {
      state.authLoading = true;
    });
    builder.addCase(editUser.fulfilled, (state, action) => {
      state.authLoading = false;
      state.user = action.payload;
      state.isAuth = true;
    });
    builder.addCase(editUser.rejected, state => {
      state.authLoading = false;
    });
    builder.addCase(addSubscriptionToUser.pending, state => {
      state.subscriptionLoading = true;
    });
    builder.addCase(addSubscriptionToUser.fulfilled, (state, action) => {
      state.subscriptionLoading = false;
      state.user = {...state.user, user_plan: {...action.payload}};
    });
    builder.addCase(addSubscriptionToUser.rejected, state => {
      state.subscriptionLoading = false;
    });
  },
});

export const {setLoading, setToken, setUser, setIsAuth} = userAuthSlice.actions;
