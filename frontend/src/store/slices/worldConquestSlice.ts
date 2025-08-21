import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';
import {
  IContinentConquest,
  IContinentSummaryConquest,
  ICountryConquest
} from '../../types/worldConquest';
import { StatusEnum } from '../../utils/constants';

interface WorldConquestState {
  continents: IContinentSummaryConquest[];
  continent: IContinentConquest | null;
  country: ICountryConquest | null;

  loadingContinents: boolean;
  loadingContinent: boolean;
  loadingCountry: boolean;

  error: string | null;
}

interface FetchArgs {
  idUser: string;
}
interface FetchContinentArgs extends FetchArgs {
  continentName: string;
}
interface FetchCountryArgs extends FetchArgs {
  countryName: string;
}

const initialState: WorldConquestState = {
  continents: [],
  continent: null,
  country: null,
  loadingContinents: false,
  loadingContinent: false,
  loadingCountry: false,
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
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement des continents.'
        })
      );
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
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement du continent.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

// Country Detailed
export const fetchCountry = createAsyncThunk<
  ICountryConquest,
  FetchCountryArgs,
  { dispatch: AppDispatch }
>(
  'worldConquest/fetchCountry',
  async ({ idUser, countryName }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/world-conquest/country`,
        {
          params: { idUser, countryName }
        }
      );
      return response.data.country;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement du pays.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);
//#endregion
//#region createSlice
const worldConquestSlice = createSlice({
  name: 'worldConquest',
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
      })
      // Country Detailed
      .addCase(fetchCountry.pending, state => {
        state.loadingCountry = true;
        state.error = null;
      })
      .addCase(fetchCountry.fulfilled, (state, action) => {
        state.loadingCountry = false;
        state.country = action.payload;
      })
      .addCase(fetchCountry.rejected, (state, action) => {
        state.loadingCountry = false;
        state.error = action.payload as string;
      });
  }
});
//#endregion
export const worldConquestStore = (state: RootState) => state.worldConquest;
export default worldConquestSlice.reducer;
