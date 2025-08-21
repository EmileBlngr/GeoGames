import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';
import { IQuizFlowClassic } from '../../types/question';
import { StatusEnum } from '../../utils/constants';

interface QuizFlowState {
  quizFlowClassic: IQuizFlowClassic | null;
  classicSingleOrMultipleAnswerIds: string[];
  classicTextAnswer: string;
  newRank: SendQuizResultsResponse | null;
  loadingQuestions: boolean;
  loadingAnswer: boolean;
  loadingResults: boolean;
  error: string | null;
}

interface FetchArgs {
  idUser: string;
}
interface FetchQuestionsArgs extends FetchArgs {
  idQuiz: string;
}
interface FetchAnswerClassicArgs extends FetchArgs {
  idQuiz: string;
  idQuestion: string;
}
interface SendQuizResultsArgs extends FetchArgs {
  idQuiz: string;
  score: number;
}
interface SendQuizResultsResponse {
  newRank: number;
  totalPlayers: number;
}
const initialState: QuizFlowState = {
  quizFlowClassic: null,
  classicSingleOrMultipleAnswerIds: [],
  classicTextAnswer: '',
  newRank: null,
  loadingResults: false,
  loadingQuestions: false,
  loadingAnswer: false,
  error: null
};
//#region fetch methods
// Questions Classic Quiz
export const fetchQuestionsClassic = createAsyncThunk<
  IQuizFlowClassic,
  FetchQuestionsArgs,
  { dispatch: AppDispatch }
>(
  'quizFlow/fetchQuestionsClassic',
  async ({ idUser, idQuiz }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quiz-flow/classic/${idQuiz}`,
        {
          params: { idUser }
        }
      );
      return response.data.quiz;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement des questions.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

// Specific Single or multiple Answer
export const fetchSingleOrMultipleAnswerClassic = createAsyncThunk<
  string[],
  FetchAnswerClassicArgs,
  { dispatch: AppDispatch }
>(
  'quizFlow/fetchSingleOrMultipleAnswerClassic',
  async ({ idUser, idQuiz, idQuestion }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quiz-flow/classic/${idQuiz}/single-or-multiple-answer/${idQuestion}`,
        {
          params: { idUser }
        }
      );
      return response.data.answer;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement de la réponse.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

// Specific Text Answer
export const fetchTextAnswerClassic = createAsyncThunk<
  string,
  FetchAnswerClassicArgs,
  { dispatch: AppDispatch }
>(
  'quizFlow/fetchTextAnswerClassic',
  async ({ idUser, idQuiz, idQuestion }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quiz-flow/classic/${idQuiz}/text-answer/${idQuestion}`,
        {
          params: { idUser }
        }
      );
      return response.data.answer;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: 'Erreur lors du chargement de la réponse.'
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);
// Send Quiz Results
export const sendQuizResultsClassic = createAsyncThunk<
  SendQuizResultsResponse,
  SendQuizResultsArgs,
  { dispatch: AppDispatch }
>(
  'quizFlow/sendQuizResultsClassic',
  async ({ idUser, idQuiz, score }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_GEOGAMES_URL}/quiz-flow/classic/results`,
        {
          idUser,
          idQuiz,
          score
        }
      );
      return response.data.newRank;
    } catch (error: any) {
      dispatch(
        showNotification({
          status: StatusEnum.Error,
          message: "Erreur lors de l'envoi des résultats."
        })
      );
      return rejectWithValue(error.response.data);
    }
  }
);

//#endregion
//#region createSlice
const quizFlowSlice = createSlice({
  name: 'quizFlow',
  initialState,
  reducers: {
    clearQuestions(state) {
      state.quizFlowClassic = null;
    },
    clearAnswers(state) {
      state.classicSingleOrMultipleAnswerIds = [];
      state.classicTextAnswer = '';
    },
    clearResults(state) {
      state.newRank = null;
    }
  },
  extraReducers: builder => {
    builder
      // Questions Classic Quiz
      .addCase(fetchQuestionsClassic.pending, state => {
        state.loadingQuestions = true;
        state.error = null;
      })
      .addCase(fetchQuestionsClassic.fulfilled, (state, action) => {
        state.loadingQuestions = false;
        state.quizFlowClassic = action.payload;
      })
      .addCase(fetchQuestionsClassic.rejected, (state, action) => {
        state.loadingQuestions = false;
        state.error = action.payload as string;
      })
      // Single or multiple Answer Classic Quiz
      .addCase(fetchSingleOrMultipleAnswerClassic.pending, state => {
        state.loadingAnswer = true;
        state.error = null;
      })
      .addCase(
        fetchSingleOrMultipleAnswerClassic.fulfilled,
        (state, action) => {
          state.loadingAnswer = false;
          state.classicSingleOrMultipleAnswerIds = action.payload;
        }
      )
      .addCase(fetchSingleOrMultipleAnswerClassic.rejected, (state, action) => {
        state.loadingAnswer = false;
        state.error = action.payload as string;
      })
      // Text Answer Classic Quiz
      .addCase(fetchTextAnswerClassic.pending, state => {
        state.loadingAnswer = true;
        state.error = null;
      })
      .addCase(fetchTextAnswerClassic.fulfilled, (state, action) => {
        state.loadingAnswer = false;
        state.classicTextAnswer = action.payload;
      })
      .addCase(fetchTextAnswerClassic.rejected, (state, action) => {
        state.loadingAnswer = false;
        state.error = action.payload as string;
      })
      // Send Quiz Results
      .addCase(sendQuizResultsClassic.pending, state => {
        state.loadingResults = true;
        state.error = null;
      })
      .addCase(sendQuizResultsClassic.fulfilled, (state, action) => {
        state.loadingResults = false;
        state.newRank = action.payload;
      })
      .addCase(sendQuizResultsClassic.rejected, (state, action) => {
        state.loadingResults = false;
        state.error = action.payload as string;
      });
  }
});
//#endregion

export const { clearQuestions } = quizFlowSlice.actions;
export const { clearAnswers } = quizFlowSlice.actions;
export const { clearResults } = quizFlowSlice.actions;

export const quizFlowStore = (state: RootState) => state.quizFlow;
export default quizFlowSlice.reducer;
