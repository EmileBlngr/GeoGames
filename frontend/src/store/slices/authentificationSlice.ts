import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';
import { IUser } from '../../types/user';
import { StatusEnum } from '../../utils/constants';
import { setUser, setUserProfile } from './userSlice';

export interface authentificationState {
  token: string;
  isSignUp: boolean;
  loadingSignIn: boolean;
  loadingSignUp: boolean;
  loadingLoginGoogle: boolean;
  error: string | null;
}

interface AuthentificationResponse {
  token: string;
  user: IUser;
}

interface GoogleAuthentificationResponse extends AuthentificationResponse {
  isSignUp: boolean;
}

interface SignInArgs {
  email: string;
  password: string;
}

interface SignUpArgs {
  email: string;
  password: string;
}

interface LoginGoogleArgs {
  googleToken: string;
}

const initialState: authentificationState = {
  token: '',
  isSignUp: false,
  loadingSignIn: false,
  loadingSignUp: false,
  loadingLoginGoogle: false,
  error: null
};

//#region fetch methods
// Sign In
export const signIn = createAsyncThunk<
  AuthentificationResponse,
  SignInArgs,
  { dispatch: AppDispatch }
>(
  'auth/sign-in',
  async ({ email, password }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_GEOGAMES_URL}/auth/sign-in`, {
        email,
        password
      });
      dispatch(setUser(response.data.user));
      return response.data;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: "Erreur lors de l'authentification: ".concat(
            error.response.data.error
          )
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

// Sign Up
export const signUp = createAsyncThunk<
  AuthentificationResponse,
  SignUpArgs,
  { dispatch: AppDispatch }
>(
  'auth/sign-up',
  async ({ email, password }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_GEOGAMES_URL}/auth/sign-up`, {
        email,
        password
      });
      dispatch(setUser(response.data.user));
      return response.data;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors de la création du compte: '.concat(
            error.response.data.error
          )
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

// Sign Up
export const googleLogin = createAsyncThunk<
  GoogleAuthentificationResponse,
  LoginGoogleArgs,
  { dispatch: AppDispatch }
>(
  'auth/google-login',
  async ({ googleToken }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_GEOGAMES_URL}/auth/google-login`,
        {
          googleToken
        }
      );
      dispatch(setUser(response.data.user));
      return response.data;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors de la connexion au compte google: '.concat(
            error.response.data.error
          )
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

export const logout = createAsyncThunk<void, void, { dispatch: AppDispatch }>(
  'auth/logout',
  async (_, { dispatch }) => {
    dispatch(setUser(null));
    dispatch(setUserProfile(null));
  }
);

//#endregion
//#region createSlice
const authentificationSlice: any = createSlice({
  name: 'authentification',
  initialState,
  reducers: {
    clearIsSignUp(state) {
      state.isSignUp = false;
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
      })
      .addCase(signUp.rejected, (state, action) => {
        state.loadingSignUp = false;
        state.error = action.payload as string;
      })
      // Login Google
      .addCase(googleLogin.pending, state => {
        state.loadingLoginGoogle = true;
        state.error = null;
      })
      .addCase(googleLogin.fulfilled, (state, action) => {
        state.loadingLoginGoogle = false;
        state.token = action.payload.token;
        state.isSignUp = action.payload.isSignUp;
      })
      .addCase(googleLogin.rejected, (state, action) => {
        state.loadingLoginGoogle = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logout.fulfilled, state => {
        state.token = '';
      });
  }
});
//#endregion
export const { clearIsSignUp } = authentificationSlice.actions;

export const authentificationStore = (state: RootState) =>
  state.authentification;
export const authentificationReducer = authentificationSlice.reducer;
