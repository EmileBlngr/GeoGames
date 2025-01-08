import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import quizReducer from './slices/quizSlice';
import quizFlowReducer from './slices/quizFlowSlice';
import worldConquestReducer from './slices/worldConquestSlice';
import authentificationReducer from './slices/authentificationSlice';
import userReducer from './slices/userSlice';

import notificationReducer from './slices/notificationSlice';

const persistConfig = {
  key: 'root',
  storage
};

const authentificationPersistedReducer = persistReducer(
  persistConfig,
  authentificationReducer
);

const store = configureStore({
  reducer: {
    quizzes: quizReducer,
    quizFlow: quizFlowReducer,
    worldConquest: worldConquestReducer,
    authentification: authentificationPersistedReducer,
    user: userReducer,
    notification: notificationReducer
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware()
});

const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const API_GEOGAMES_URL: string =
  process.env.API_GEOGAMES_URL || 'http://localhost:5000';

export { store, persistor };
