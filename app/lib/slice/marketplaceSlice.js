import {createSlice} from '@reduxjs/toolkit';
import {
  fetchInstalledTools,
  fetchMarketplaceByIdData,
  fetchMarketplaceData,
  fetchMoreMarketplaceData,
  getToolById,
  removeToolFromClone,
} from '../thunk/marketplaceThunk';

const initialState = {
  unInstallModal: 0,
  searchValue: '',
  searchActiveValue: '',
  pathForRequest: 'tools',
  toolIdForScroll: null,
  isLoading: false,
  toolById: null,
  toolsList: [],
  toolsListTotal: 0,
  isToolsListLoading: false,
  favoriteTools: [],
  installedTools: [],
  isLoadingAddToll: null,
  installedToolNow: null,
  selectedCategory: [],
  categories: [],
  ratingModal: 0,
};
export const marketplaceSlice = createSlice({
  name: 'marketplace',
  initialState,
  reducers: {
    setMarketplace: (state, action) => {
      state.marketplace = action.payload;
    },
    setInstalledToolNow: (state, action) => {
      state.installedToolNow = action.payload;
    },
    resetToolById: (state, action) => {
      state.toolById = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchMarketplaceData.pending, state => {
        state.isLoading = true;
      })
      .addCase(fetchMarketplaceData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.toolsList = action.payload.results;
        state.toolsListTotal = action.payload.count;
      })
      .addCase(fetchMarketplaceData.rejected, (state, action) => {
        state.isLoading = false;
        console.log('Fetch marketplace data rejected:', action.error.message);
      });
    builder.addCase(fetchMoreMarketplaceData.pending, state => {
      state.isToolsListLoading = true;
    });
    builder.addCase(fetchMoreMarketplaceData.fulfilled, (state, action) => {
      state.isToolsListLoading = false;
      state.toolsList = [...state.toolsList, ...action.payload.results];
      state.toolsListTotal = action.payload.count;
    });
    builder.addCase(fetchMoreMarketplaceData.rejected, (state, action) => {
      state.isToolsListLoading = false;
      console.log('Fetch marketplace data rejected:', action.error.message);
    });
    builder
      .addCase(getToolById.pending, state => {
        state.isLoading = true;
      })
      .addCase(getToolById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.toolById = action.payload;
      })
      .addCase(getToolById.rejected, (state, action) => {
        state.isLoading = false;
        console.log('Fetch marketplace data rejected:', action.error.message);
      });
    builder.addCase(fetchInstalledTools.fulfilled, (state, action) => {
      state.isLoadingAddToll = null;
      state.installedTools = action.payload.map(item => item.id);
    });
    builder.addCase(fetchInstalledTools.pending, state => {
      state.isLoadingAddToll = true;
    });
    builder.addCase(fetchInstalledTools.rejected, state => {
      state.isLoadingAddToll = false;
    });
    builder.addCase(removeToolFromClone.fulfilled, (state, action) => {
      state.isLoadingAddToll = null;
      state.installedTools = action.payload.map(item => item.id);
    });
  },
});

export const {setInstalledToolNow, resetToolById} = marketplaceSlice.actions;
