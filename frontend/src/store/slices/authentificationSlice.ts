import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';

interface authentificationState {
  token: string;
  loadingSignIn: boolean;
  error: string | null;
}

interface FetchSignInArgs {
  email: string;
  password: string;
}

const initialState: authentificationState = {
  token: '',
  loadingSignIn: false,
  error: null
};

//#region fetch methods
// Sign In
export const signIn = createAsyncThunk<
  string,
  FetchSignInArgs,
  { dispatch: AppDispatch }
>(
  'auth/sign-in',
  async ({ email, password }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_GEOGAMES_URL}/auth/sign-in`, {
        email,
        password
      });
      return response.data.token;
    } catch (error: any) {
      dispatch(
        showNotification(
          "Erreur lors de l'authentification: ".concat(error.response.data)
        )
      );
      return rejectWithValue(error.response.data);
    }
  }
);

//#endregion
//#region createSlice
const authentificationSlice = createSlice({
  name: 'authentification',
  initialState,
  reducers: {
    clearToken(state) {
      state.token = '';
    }
  },
  extraReducers: builder => {
    builder
      // Sign In
      .addCase(signIn.pending, state => {
        state.loadingSignIn = true;
        state.error = null;
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.loadingSignIn = false;
        state.token = action.payload;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.loadingSignIn = false;
        state.error = action.payload as string;
      });
  }
});
//#endregion

export const { clearToken } = authentificationSlice.actions;

export const authentificationStore = (state: RootState) =>
  state.authentification;
export default authentificationSlice.reducer;
