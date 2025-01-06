import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';
import { IUser } from '../../types/user';

interface authentificationState {
  token: string;
  user: IUser | null;
  loadingSignIn: boolean;
  loadingSignUp: boolean;
  error: string | null;
}

interface AuthentificationResponse {
  token: string;
  user: IUser;
}

interface FetchSignInArgs {
  email: string;
  password: string;
}

interface FetchSignUpArgs {
  username: string;
  email: string;
  password: string;
}

const initialState: authentificationState = {
  token: '',
  user: null,
  loadingSignIn: false,
  loadingSignUp: false,
  error: null
};

//#region fetch methods
// Sign In
export const signIn = createAsyncThunk<
  AuthentificationResponse,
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
      console.log(response.data);
      return response.data;
    } catch (error: any) {
      dispatch(
        showNotification(
          "Erreur lors de l'authentification: ".concat(
            error.response.data.error
          )
        )
      );
      return rejectWithValue(error.response.data);
    }
  }
);

// Sign Up
export const signUp = createAsyncThunk<
  AuthentificationResponse,
  FetchSignUpArgs,
  { dispatch: AppDispatch }
>(
  'auth/sign-up',
  async ({ username, email, password }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_GEOGAMES_URL}/auth/sign-up`, {
        username,
        email,
        password
      });
      console.log(response.data);
      return response.data;
    } catch (error: any) {
      dispatch(
        showNotification(
          'Erreur lors de la création du compte: '.concat(
            error.response.data.error
          )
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
    logout(state) {
      state.token = '';
      state.user = null;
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
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.loadingSignIn = false;
        state.error = action.payload as string;
      })
      // Sign Up
      .addCase(signUp.pending, state => {
        state.loadingSignUp = true;
        state.error = null;
      })
      .addCase(signUp.fulfilled, (state, action) => {
        state.loadingSignUp = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(signUp.rejected, (state, action) => {
        state.loadingSignUp = false;
        state.error = action.payload as string;
      });
  }
});
//#endregion

export const { logout } = authentificationSlice.actions;

export const authentificationStore = (state: RootState) =>
  state.authentification;
export default authentificationSlice.reducer;
