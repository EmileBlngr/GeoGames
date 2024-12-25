import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_GEOGAMES_URL, AppDispatch, RootState } from '../store';
import { showNotification } from './notificationSlice';
import { IQuestionClassic } from '../../types/question';

interface QuizFlowState {
  classicQuestions: IQuestionClassic[];
  loadingQuestions: boolean;
  error: string | null;
}

interface FetchArgs {
  idUser: string;
}
interface FetchQuestionsArgs extends FetchArgs {
  idQuiz: string;
}

const initialState: QuizFlowState = {
  classicQuestions: [],
  loadingQuestions: false,
  error: null
};
//#region fetch methods
// Questions Classic Quiz
export const fetchQuestionsClassic = createAsyncThunk<
  IQuestionClassic[],
  FetchQuestionsArgs,
  { dispatch: AppDispatch }
>(
  'quizFlow/fetchQuestions',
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

//#endregion
//#region createSlice
const quizFlowSlice = createSlice({
  name: 'quizFlow',
  initialState,
  reducers: {
    clearQuestions(state) {
      state.classicQuestions = [];
    }
  },
  extraReducers: builder => {
    builder
      // Continents Summary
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
      });
  }
});
//#endregion

export const { clearQuestions } = quizFlowSlice.actions;

export const quizFlowStore = (state: RootState) => state.quizFlow;
export default quizFlowSlice.reducer;
