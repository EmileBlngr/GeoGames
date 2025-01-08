import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, RootState } from '../store';
import { showNotification } from './notificationSlice';

interface userState {
  error: string | null;
}

interface CompleteProfileArgs {
  avatarColor: string;
  country: string;
}

const initialState: userState = {
  error: null
};

//#region fetch methods
// Complete profile
export const completeProfile = createAsyncThunk<void, CompleteProfileArgs>(
  'user/complete-profile',
  async ({ avatarColor, country }, { dispatch, rejectWithValue }) => {
    try {
      await axios.post(`${API_GEOGAMES_URL}/user/complete-profile`, {
        avatarColor,
        country
      });
    } catch (error: any) {
      dispatch(
        showNotification(
          'Erreur lors de la création du compte: '.concat(
            error.response?.data?.error || error.message
          )
        )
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
  reducers: {},
  extraReducers: builder => {
    builder
      // Sign Up
      .addCase(completeProfile.pending, state => {
        state.error = null;
      })
      .addCase(completeProfile.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  }
});
//#endregion

export const userStore = (state: RootState) => state.user;
export default userSlice.reducer;
