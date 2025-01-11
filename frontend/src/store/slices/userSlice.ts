import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, RootState } from '../store';
import { showNotification } from './notificationSlice';
import { StatusEnum } from '../../utils/constants';
import { IUser } from '../../types/user';

interface userState {
  user: IUser | null;
  error: string | null;
}

interface CompleteProfileArgs {
  avatarColor: string;
  country: string;
}

const initialState: userState = {
  user: null,
  error: null
};
interface CompleteProfileResponse {
  token: string;
  user: IUser;
}
//#region fetch methods
// Complete profile
export const completeProfile = createAsyncThunk<
  CompleteProfileResponse,
  CompleteProfileArgs
>(
  'user/complete-profile',
  async ({ avatarColor, country }, { dispatch, rejectWithValue, getState }) => {
    try {
      const state: RootState = getState() as RootState;
      const { token } = state.authentification;
      const response = await axios.post(
        `${API_GEOGAMES_URL}/user/complete-profile`,
        { avatarColor, country },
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
      console.log(response.data);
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

//#endregion
//#region createSlice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<IUser | null>) => {
      state.user = action.payload;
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
      });
  }
});
//#endregion

export const { setUser } = userSlice.actions;

export const userStore = (state: RootState) => state.user;
export default userSlice.reducer;
