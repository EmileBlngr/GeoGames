import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { IQuizAbstract } from '../../types/quiz';
import { showNotification } from './notificationSlice';

interface QuizState {
  recentlyPlayedQuizzes: IQuizAbstract[];
  mostPopularQuizzes: IQuizAbstract[];
  myQuizzes: IQuizAbstract[];
  newQuizzes: IQuizAbstract[];
  loadingRecentlyPlayedQuizzes: boolean;
  loadingMostPopularQuizzes: boolean;
  loadingMyQuizzes: boolean;
  loadingNewQuizzes: boolean;
  error: string | null;
}

interface FetchRecentlyPlayedQuizzesArgs {
  idUser: string;
  limit?: number;
}

const initialState: QuizState = {
  recentlyPlayedQuizzes: [],
  mostPopularQuizzes: [],
  myQuizzes: [],
  newQuizzes: [],
  loadingRecentlyPlayedQuizzes: false,
  loadingMostPopularQuizzes: false,
  loadingMyQuizzes: false,
  loadingNewQuizzes: false,
  error: null
};

//Recently Played Quizzes
export const fetchRecentlyPlayedQuizzes = createAsyncThunk<
  IQuizAbstract[],
  FetchRecentlyPlayedQuizzesArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchRecentlyPlayedQuizzes',
  async ({ idUser, limit }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quizzes/recently-played`,
        {
          params: { idUser, limit }
        }
      );
      return response.data.quizzes;
    } catch (error: any) {
      dispatch(
        showNotification('Erreur lors du chargement des quiz récemment joués.')
      );
      return rejectWithValue(error.response.data);
    }
  }
);
//Most Popular Quizzes
export const fetchMostPopularQuizzes = createAsyncThunk<
  IQuizAbstract[],
  FetchRecentlyPlayedQuizzesArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchMostPopularQuizzes',
  async ({ idUser, limit }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quizzes/most-popular`,
        {
          params: { idUser, limit }
        }
      );
      return response.data.quizzes;
    } catch (error: any) {
      dispatch(
        showNotification(
          'Erreur lors du chargement des quiz les plus populaires.'
        )
      );
      return rejectWithValue(error.response.data);
    }
  }
);

//My Quizzes
export const fetchMyQuizzes = createAsyncThunk<
  IQuizAbstract[],
  FetchRecentlyPlayedQuizzesArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchMyQuizzes',
  async ({ idUser, limit }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quizzes/my-quizzes`,
        {
          params: { idUser, limit }
        }
      );
      return response.data.quizzes;
    } catch (error: any) {
      dispatch(showNotification('Erreur lors du chargement de mes quiz.'));
      return rejectWithValue(error.response.data);
    }
  }
);

//New Quizzes
export const fetchNewQuizzes = createAsyncThunk<
  IQuizAbstract[],
  FetchRecentlyPlayedQuizzesArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchNewQuizzes',
  async ({ idUser, limit }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quizzes/new-quizzes`,
        {
          params: { idUser, limit }
        }
      );
      return response.data.quizzes;
    } catch (error: any) {
      dispatch(showNotification('Erreur lors du chargement des quiz récents.'));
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

      //Recently Played Quizzes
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
      })

      //Most Popular Quizzes
      .addCase(fetchMostPopularQuizzes.pending, state => {
        state.loadingMostPopularQuizzes = true;
        state.error = null;
      })
      .addCase(fetchMostPopularQuizzes.fulfilled, (state, action) => {
        state.loadingMostPopularQuizzes = false;
        state.mostPopularQuizzes = action.payload;
      })
      .addCase(fetchMostPopularQuizzes.rejected, (state, action) => {
        state.loadingMostPopularQuizzes = false;
        state.error = action.payload as string;
      })

      //My Quizzes
      .addCase(fetchMyQuizzes.pending, state => {
        state.loadingMyQuizzes = true;
        state.error = null;
      })
      .addCase(fetchMyQuizzes.fulfilled, (state, action) => {
        state.loadingMyQuizzes = false;
        state.myQuizzes = action.payload;
      })
      .addCase(fetchMyQuizzes.rejected, (state, action) => {
        state.loadingMyQuizzes = false;
        state.error = action.payload as string;
      })

      //New Quizzes
      .addCase(fetchNewQuizzes.pending, state => {
        state.loadingNewQuizzes = true;
        state.error = null;
      })
      .addCase(fetchNewQuizzes.fulfilled, (state, action) => {
        state.loadingNewQuizzes = false;
        state.newQuizzes = action.payload;
      })
      .addCase(fetchNewQuizzes.rejected, (state, action) => {
        state.loadingNewQuizzes = false;
        state.error = action.payload as string;
      });
  }
});

export const selectQuizzes = (state: RootState) => state.quizzes;
export default quizSlice.reducer;
