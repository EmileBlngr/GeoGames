import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';
import {
  IContinentConquest,
  IContinentSummaryConquest
} from '../../types/worldConquest';

interface WorldConquestState {
  continents: IContinentSummaryConquest[];
  continent: IContinentConquest | null;
  loadingContinents: boolean;
  loadingContinent: boolean;
  error: string | null;
}

interface FetchArgs {
  idUser: string;
}

interface FetchContinentArgs extends FetchArgs {
  continentName: string;
}

const initialState: WorldConquestState = {
  continents: [],
  continent: null,
  loadingContinents: false,
  loadingContinent: false,
  error: null
};
//#region fetch methods
// Continents Summary
export const fetchContinentsSummary = createAsyncThunk<
  IContinentSummaryConquest[],
  FetchArgs,
  { dispatch: AppDispatch }
>(
  'worldConquest/fetchContinentsSummary',
  async ({ idUser }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/world-conquest/continents/summary`,
        {
          params: { idUser }
        }
      );
      return response.data.continents;
    } catch (error: any) {
      dispatch(showNotification('Erreur lors du chargement des continents.'));
      return rejectWithValue(error.response.data);
    }
  }
);

// Continent Detailed
export const fetchContinent = createAsyncThunk<
  IContinentConquest,
  FetchContinentArgs,
  { dispatch: AppDispatch }
>(
  'worldConquest/fetchContinent',
  async ({ idUser, continentName }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/world-conquest/continent`,
        {
          params: { idUser, continentName }
        }
      );
      return response.data.continent;
    } catch (error: any) {
      dispatch(showNotification('Erreur lors du chargement du continent.'));
      return rejectWithValue(error.response.data);
    }
  }
);
//#endregion
//#region createSlice
const worldConquestSlice = createSlice({
  name: 'quizzes',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // Continents Summary
      .addCase(fetchContinentsSummary.pending, state => {
        state.loadingContinents = true;
        state.error = null;
      })
      .addCase(fetchContinentsSummary.fulfilled, (state, action) => {
        state.loadingContinents = false;
        state.continents = action.payload;
      })
      .addCase(fetchContinentsSummary.rejected, (state, action) => {
        state.loadingContinents = false;
        state.error = action.payload as string;
      })
      // Continent Detailed
      .addCase(fetchContinent.pending, state => {
        state.loadingContinent = true;
        state.error = null;
      })
      .addCase(fetchContinent.fulfilled, (state, action) => {
        state.loadingContinent = false;
        state.continent = action.payload;
      })
      .addCase(fetchContinent.rejected, (state, action) => {
        state.loadingContinent = false;
        state.error = action.payload as string;
      });
  }
});
//#endregion
export const worldConquest = (state: RootState) => state.worldConquest;
export default worldConquestSlice.reducer;
