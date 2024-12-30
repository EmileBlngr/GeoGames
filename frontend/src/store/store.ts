import { configureStore } from '@reduxjs/toolkit';
import quizReducer from './slices/quizSlice';
import quizFlowReducer from './slices/quizFlowSlice';
import worldConquestReducer from './slices/worldConquestSlice';
import notificationReducer from './slices/notificationSlice';

const store = configureStore({
  reducer: {
    quizzes: quizReducer,
    quizFlow: quizFlowReducer,
    worldConquest: worldConquestReducer,
    notification: notificationReducer
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware()
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const API_GEOGAMES_URL: string =
  process.env.API_GEOGAMES_URL || 'http://localhost:3000';

export default store;
