import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  AddToolToCloneThunkBodyType,
  AddToolToCloneThunkType,
  MarketplaceByIdBodyType,
  MarketPlaceToolsParamsType,
  MarketPlaceToolsThunkType,
} from '../types/marketplaceTypes';
import {marketplaceApi} from '../api/marketplaceApi';
import {setInstalledToolNow} from '../slice/marketplaceSlice';
import {fetchClones} from './botsThunk';

export const fetchMarketplaceData = createAsyncThunk(
  'marketplace/fetchMarketplaceData',
  async (data: MarketPlaceToolsParamsType, thunkAPI) => {
    try {
      const response = await marketplaceApi.fetchMarketplace(data);
      return {
        count: response.data.result.total,
        results: response.data.result.data,
      };
    } catch (e) {
      console.log('error', e);
      return thunkAPI.rejectWithValue(e);
    }
  },
);
export const fetchMoreMarketplaceData = createAsyncThunk(
  'marketplace/fetchMoreMarketplaceData',
  async (params: MarketPlaceToolsThunkType, thunkAPI) => {
    try {
      const response = await marketplaceApi.fetchMarketplace(params.data);
      if (response.status === 200) {
        params.callback && params.callback();
        return {
          count: response.data.result.total,
          results: response.data.result.data,
        };
      }
    } catch (e) {
      console.log('error', e);
      return thunkAPI.rejectWithValue(e);
    }
  },
);

export const addToolToClone = createAsyncThunk(
  'marketplace/addToolToClone',
  async (body: AddToolToCloneThunkType, thunkAPI) => {
    try {
      const response = await marketplaceApi.addToolToClone({
        tool_id: body.tool_id,
      });
      if (response.status === 201) {
        thunkAPI.dispatch(fetchInstalledTools());
        thunkAPI.dispatch(setInstalledToolNow(body.tool_id));
        setTimeout(() => thunkAPI.dispatch(setInstalledToolNow(null)), 3000);
        if (body.callback) {
          body.callback();
        }
      }
      return response.data;
    } catch (e) {
      console.log('error', e);
    }
  },
);
export const fetchInstalledTools = createAsyncThunk(
  'marketplace/fetchInstalledTools',
  async () => {
    try {
      const response = await marketplaceApi.fetchInstalledTools();
      return response.data;
    } catch (e) {
      console.log('error', e);
    }
  },
);
export const fetchMarketplaceByIdData = createAsyncThunk(
  'marketplace/fetchMarketplaceByIdData',
  async (body: MarketplaceByIdBodyType) => {
    try {
      const response = await marketplaceApi.fetchMarketplaceByIdData(body);
      if (response.data && body.callback) {
        body.callback();
      }
      return response.data;
    } catch (e) {
      console.log('error', e);
    }
  },
);

export const removeToolFromClone = createAsyncThunk(
  'marketplace/removeToolFromClone',
  async (body: AddToolToCloneThunkBodyType, thunkAPI) => {
    try {
      const response = await marketplaceApi.removeToolFromClone({
        tool_id: body.tool_id,
      });
      if (response.status === 200) {
        thunkAPI.dispatch(fetchInstalledTools());
        thunkAPI.dispatch(fetchClones());
      }
      body.callback && body.callback();
      return body.tool_id;
    } catch (e) {
      console.log('error', e);
    }
  },
);

export const getToolById = createAsyncThunk(
  'marketplace/getToolById',
  async (body: MarketplaceByIdBodyType, thunkAPI) => {
    try {
      const response = await marketplaceApi.getToolDetailsById(body.id);
      if (response.data) {
        if (body.callback) {
          body.callback();
        }
        return response.data.result;
      }
    } catch (e) {
      console.log('error', e);
      return thunkAPI.rejectWithValue(e);
    }
  },
);
