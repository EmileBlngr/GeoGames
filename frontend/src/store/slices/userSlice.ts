import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';
import { StatusEnum } from '../../utils/constants';
import { IUser, IUserProfile } from '../../types/user';
import axiosInstance from '../../axiosConfig';

interface userState {
  user: IUser | null;
  userProfile: IUserProfile | null;
  error: string | null;
}

interface CompleteProfileArgs {
  avatarColor: string;
  country: string;
  username: string;
}

interface FetchProfileArgs {
  username: string;
}

const initialState: userState = {
  user: null,
  userProfile: null,
  error: null
};
interface CompleteProfileResponse {
  token: string;
  user: IUser;
}

interface FetchProfileResponse {
  userProfile: IUserProfile;
}
//#region fetch methods
// Complete profile
export const completeProfile = createAsyncThunk<
  CompleteProfileResponse,
  CompleteProfileArgs,
  { dispatch: AppDispatch }
>(
  'user/complete-profile',
  async (
    { avatarColor, country, username },
    { dispatch, rejectWithValue, getState }
  ) => {
    try {
      const state: RootState = getState() as RootState;
      const { token } = state.authentification;
      const response = await axiosInstance.post(
        `${API_GEOGAMES_URL}/user/complete-profile`,
        { avatarColor, country, username },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      dispatch(
        showNotification({
          status: StatusEnum.Success,
          message: 'Profil mis à jour avec succès!'
        })
      );
      return response.data;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors de la complétion du profil: '.concat(
            error.response?.data?.error || error.message
          )
        })
      );
      return rejectWithValue(error.response?.data);
    }
  }
);

// See Profile
export const fetchProfile = createAsyncThunk<
  FetchProfileResponse,
  FetchProfileArgs,
  { dispatch: AppDispatch }
>(
  'user/seeProfile',
  async ({ username }, { dispatch, rejectWithValue, getState }) => {
    try {
      const state: RootState = getState() as RootState;
      const { token } = state.authentification;
      const response = await axiosInstance.get(
        `${API_GEOGAMES_URL}/user/see-profile/${username}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement du profil.'
        })
      );
      return rejectWithValue(error.response?.data);
    }
  }
);

//#endregion
//#region createSlice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<IUser | null>) => {
      state.user = action.payload;
    },
    setUserProfile: (state, action: PayloadAction<IUserProfile | null>) => {
      state.userProfile = action.payload;
    }
  },
  extraReducers: builder => {
    builder
      // Complete Profile
      .addCase(completeProfile.pending, state => {
        state.error = null;
      })
      .addCase(completeProfile.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(completeProfile.fulfilled, (state, action) => {
        state.user = action.payload.user;
      })
      // See Profile
      .addCase(fetchProfile.pending, state => {
        state.error = null;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.userProfile = action.payload.userProfile;
      });
  }
});
//#endregion

export const { setUser } = userSlice.actions;
export const { setUserProfile } = userSlice.actions;

export const userStore = (state: RootState) => state.user;
export default userSlice.reducer;
