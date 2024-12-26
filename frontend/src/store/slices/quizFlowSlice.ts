import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';
import { IQuestionClassic } from '../../types/question';

interface QuizFlowState {
  classicQuestions: IQuestionClassic[];
  classicAnswerIds: string[];
  loadingQuestions: boolean;
  loadingAnswer: boolean;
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

const initialState: QuizFlowState = {
  classicQuestions: [],
  classicAnswerIds: [],
  loadingQuestions: false,
  loadingAnswer: false,
  error: null
};
//#region fetch methods
// Questions Classic Quiz
export const fetchQuestionsClassic = createAsyncThunk<
  IQuestionClassic[],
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
      return response.data.questions;
    } catch (error: any) {
      dispatch(showNotification('Erreur lors du chargement des questions.'));
      return rejectWithValue(error.response.data);
    }
  }
);

// Specific Answer
export const fetchAnswerClassic = createAsyncThunk<
  string[],
  FetchAnswerClassicArgs,
  { dispatch: AppDispatch }
>(
  'quizFlow/fetchAnswerClassic',
  async ({ idUser, idQuiz, idQuestion }, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_GEOGAMES_URL}/quiz-flow/classic/${idQuiz}/answer/${idQuestion}`,
        {
          params: { idUser }
        }
      );
      return response.data.answer;
    } catch (error: any) {
      dispatch(showNotification('Erreur lors du chargement de la réponse.'));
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
      state.classicQuestions = [];
    },
    clearAnswerIds(state) {
      state.classicAnswerIds = [];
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
        state.classicQuestions = action.payload;
      })
      .addCase(fetchQuestionsClassic.rejected, (state, action) => {
        state.loadingQuestions = false;
        state.error = action.payload as string;
      })
      // Answer Classic Quiz
      .addCase(fetchAnswerClassic.pending, state => {
        state.loadingAnswer = true;
        state.error = null;
      })
      .addCase(fetchAnswerClassic.fulfilled, (state, action) => {
        state.loadingAnswer = false;
        state.classicAnswerIds = action.payload;
      })
      .addCase(fetchAnswerClassic.rejected, (state, action) => {
        state.loadingAnswer = false;
        state.error = action.payload as string;
      });
  }
});
//#endregion

export const { clearQuestions } = quizFlowSlice.actions;
export const { clearAnswerIds } = quizFlowSlice.actions;

export const quizFlowStore = (state: RootState) => state.quizFlow;
export default quizFlowSlice.reducer;
