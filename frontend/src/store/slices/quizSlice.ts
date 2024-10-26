import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { IQuizAbstract } from '../../types/quiz';
import { showNotification } from './notificationSlice';

interface QuizState {
  recentlyPlayedQuizzes: IQuizAbstract[];
  loadingRecentlyPlayedQuizzes: boolean;
  error: string | null;
}

interface FetchRecentlyPlayedQuizzesArgs {
  idUser: string;
  limit: number;
}

const initialState: QuizState = {
  recentlyPlayedQuizzes: [],
  loadingRecentlyPlayedQuizzes: false,
  error: null
};

export const fetchRecentlyPlayedQuizzes = createAsyncThunk<
  IQuizAbstract[],
  FetchRecentlyPlayedQuizzesArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchRecentlyPlayedQuizzes',
  async ({ idUser, limit }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quiz/recently-played`,
        {
          params: { idUser, limit }
        }
      );
      return response.data.quizzes;
    } catch (error: any) {
      dispatch(showNotification('Erreur lors du chargement des quiz.'));
      return rejectWithValue(error.response.data);
    }
  }
);
const quizSlice = createSlice({
  name: 'quizzes',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchRecentlyPlayedQuizzes.pending, state => {
        state.loadingRecentlyPlayedQuizzes = true;
        state.error = null;
      })
      .addCase(fetchRecentlyPlayedQuizzes.fulfilled, (state, action) => {
        state.loadingRecentlyPlayedQuizzes = false;
        state.recentlyPlayedQuizzes = action.payload;
      })
      .addCase(fetchRecentlyPlayedQuizzes.rejected, (state, action) => {
        state.loadingRecentlyPlayedQuizzes = false;
        state.error = action.payload as string;
      });
  }
});

export const selectQuizzes = (state: RootState) => state.quizzes;
export default quizSlice.reducer;
