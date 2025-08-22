import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { IFiltersQuiz, IQuizDetail, IQuizSummary } from '../../types/quiz';
import { showNotification } from './notificationSlice';
import { StatusEnum } from '../../utils/constants';

interface QuizState {
  quizzes: IQuizSummary[];
  recentlyPlayedQuizzes: IQuizSummary[];
  mostPopularQuizzes: IQuizSummary[];
  myQuizzes: IQuizSummary[];
  newQuizzes: IQuizSummary[];
  quizDetail: IQuizDetail | null;
  loadingQuizzes: boolean;
  loadingRecentlyPlayedQuizzes: boolean;
  loadingMostPopularQuizzes: boolean;
  loadingMyQuizzes: boolean;
  loadingNewQuizzes: boolean;
  loadingQuizDetail: boolean;
  totalQuizzes: number;
  error: string | null;
}

interface FetchArgs {
  idUser: string;
}
interface FetchNotFilteredQuizzesArgs extends FetchArgs {
  limit: number;
}

interface FetchFilteredQuizzesArgs extends FetchArgs {
  page: number;
  pageSize: number;
  filters: IFiltersQuiz;
}
interface FetchQuizDetailArgs extends FetchArgs {
  idQuiz: string;
}

const initialState: QuizState = {
  quizzes: [],
  recentlyPlayedQuizzes: [],
  mostPopularQuizzes: [],
  myQuizzes: [],
  newQuizzes: [],
  quizDetail: null,
  loadingQuizzes: false,
  loadingRecentlyPlayedQuizzes: false,
  loadingMostPopularQuizzes: false,
  loadingMyQuizzes: false,
  loadingNewQuizzes: false,
  loadingQuizDetail: false,
  totalQuizzes: 0,
  error: null
};
//#region fetch methods
//All Quizzes matching filters
export const fetchQuizzes = createAsyncThunk<
  { quizzes: IQuizSummary[]; total: number },
  FetchFilteredQuizzesArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchQuizzes',
  async (
    { idUser, page, pageSize, filters },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const response = await axios.post(`${API_GEOGAMES_URL}/quizzes/quizzes`, {
        idUser,
        page,
        pageSize,
        filters
      });
      const { quizzes, total } = response.data;
      return { quizzes, total };
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement des quiz.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

//Recently Played Quizzes
export const fetchRecentlyPlayedQuizzes = createAsyncThunk<
  IQuizSummary[],
  FetchNotFilteredQuizzesArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchRecentlyPlayedQuizzes',
  async ({ idUser, limit }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quizzes/recently-played/${idUser}/${limit}`
      );
      return response.data.quizzes;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement des quiz récemment joués.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

//Most Popular Quizzes
export const fetchMostPopularQuizzes = createAsyncThunk<
  IQuizSummary[],
  FetchNotFilteredQuizzesArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchMostPopularQuizzes',
  async ({ idUser, limit }, { dispatch, rejectWithValue, getState }) => {
    try {
      const state: RootState = getState() as RootState;
      const { token } = state.authentification;
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quizzes/most-popular/${idUser}/${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data.quizzes;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement des quiz les plus populaires.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

//My Quizzes
export const fetchMyQuizzes = createAsyncThunk<
  IQuizSummary[],
  FetchNotFilteredQuizzesArgs,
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
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement de mes quiz.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

//New Quizzes
export const fetchNewQuizzes = createAsyncThunk<
  IQuizSummary[],
  FetchNotFilteredQuizzesArgs,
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
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement des quiz récents.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

//One Quiz Detail
export const fetchQuizDetail = createAsyncThunk<
  IQuizDetail,
  FetchQuizDetailArgs,
  { dispatch: AppDispatch }
>(
  'quizzes/fetchQuizDetail',
  async ({ idUser, idQuiz }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quizzes/quiz-detail`,
        {
          params: { idUser, idQuiz }
        }
      );
      return response.data.quizDetail;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement du détail du quiz.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);
//#endregion
//#region createSlice
const quizSlice = createSlice({
  name: 'quizzes',
  initialState,
  reducers: {
    clearQuizDetail(state) {
      state.quizDetail = null;
    }
  },
  extraReducers: builder => {
    builder

      //All Quizzes matching filters
      .addCase(fetchQuizzes.pending, state => {
        state.loadingQuizzes = true;
        state.error = null;
      })
      .addCase(fetchQuizzes.fulfilled, (state, action) => {
        state.loadingQuizzes = false;
        state.quizzes = action.payload.quizzes;
        state.totalQuizzes = action.payload.total;
      })
      .addCase(fetchQuizzes.rejected, (state, action) => {
        state.loadingQuizzes = false;
        state.error = action.payload as string;
      })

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
      })

      //Quiz Detail
      .addCase(fetchQuizDetail.pending, state => {
        state.loadingQuizDetail = true;
        state.error = null;
      })
      .addCase(fetchQuizDetail.fulfilled, (state, action) => {
        state.loadingQuizDetail = false;
        state.quizDetail = action.payload;
      })
      .addCase(fetchQuizDetail.rejected, (state, action) => {
        state.loadingQuizDetail = false;
        state.error = action.payload as string;
      });
  }
});
//#endregion

export const { clearQuizDetail } = quizSlice.actions;

export const quizzesStore = (state: RootState) => state.quizzes;
export default quizSlice.reducer;
