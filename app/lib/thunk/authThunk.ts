import {createAsyncThunk} from '@reduxjs/toolkit';
import filesApi from '../api/filesApi';
import authApi from '../api/authApi';

type CreateUserData = {
  full_name: string;
  email: string;
  username: string;
  registration_type: string;
  fb_id: string;
};

type EditUserData = {
  full_name?: string;
  company_name?: string;
  avtar?: string;
  successCallback?: () => void;
};

type UploadAvatarData = FormData; // Для загрузки аватара используется FormData

// Типы для коллбеков
type CallbackProps = {
  successCallback?: (imageId: string) => void;
  errorCallback?: () => void;
};

type GetUserByFirebaseIdArgs = {
  firebaseId: string;
} & CallbackProps;

type addSubscriptionToUserParamsType = {
  data: {
    planid: string;
    amount: number;
    month: number;
  };
} & CallbackProps; // Для добавления подписки кu

// AsyncThunk Actions
export const createNewUser = createAsyncThunk(
  'auth/createNewUser',
  async (
    {
      data,
      successCallback,
    }: {data: CreateUserData; successCallback?: () => void},
    thunkAPI,
  ) => {
    try {
      const response = await authApi.creteNewUser(data);
      if (response && response.status === 200) {
        if (successCallback) {
          successCallback();
        }
        return response.data.result;
      }
    } catch (e) {
      return thunkAPI.rejectWithValue(e);
    }
  },
);

export const editUser = createAsyncThunk(
  'auth/editUser',
  async ({data, userid}: {data: EditUserData; userid: string}, thunkAPI) => {
    try {
      const response = await authApi.editUser({data, userid});
      if (response.status === 200) {
        if (data.successCallback) {
          data.successCallback();
        }
        return response.data.result;
      }
    } catch (e) {
      return thunkAPI.rejectWithValue(e);
    }
  },
);

export const getUserByFirebaseId = createAsyncThunk(
  'auth/getUserByFirebaseId',
  async (
    {firebaseId, successCallback, errorCallback}: GetUserByFirebaseIdArgs,
    thunkAPI,
  ) => {
    try {
      const response = await authApi.getUserByFirebaseId(firebaseId);
      if (response.status === 200) {
        if (successCallback) {
          successCallback(response.data.result);
        }
        return response.data.result;
      }
    } catch (e) {
      console.log(e);
      if (errorCallback) {
        errorCallback();
      }
      return thunkAPI.rejectWithValue(e);
    }
  },
);

export const getUserInfo = createAsyncThunk(
  'auth/getUserInfo',
  async (userid: string, thunkAPI) => {
    try {
      const response = await authApi.getUserInfo(userid);
      if (response.status === 200) {
        return response.data.result;
      }
    } catch (e) {
      return thunkAPI.rejectWithValue(e);
    }
  },
);

export const uploadAvatar = createAsyncThunk(
  'auth/uploadAvatar',
  async (
    {
      data,
      successCallback,
      errorCallback,
    }: {data: UploadAvatarData} & CallbackProps,
    thunkAPI,
  ) => {
    try {
      const response = await filesApi.createUserAvatar(data);
      if (response.status === 200) {
        if (successCallback) {
          successCallback(response.data.result);
        }
        return response.data.result;
      }
    } catch (e) {
      if (errorCallback) {
        errorCallback();
      }
      return thunkAPI.rejectWithValue(e);
    }
  },
);

export const addSubscriptionToUser = createAsyncThunk(
  'auth/addSubscriptionToUser',
  async (params: addSubscriptionToUserParamsType, thunkAPI) => {
    try {
      const response = await authApi.addSubscriptionToUser(params.data);
      if (response.status === 200) {
        return response.data.result;
      }
    } catch (e) {
      return thunkAPI.rejectWithValue(e);
    }
  },
);
