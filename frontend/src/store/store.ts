import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import { useDispatch } from 'react-redux';
import quizReducer from './slices/quizSlice';
import quizFlowReducer from './slices/quizFlowSlice';
import worldConquestReducer from './slices/worldConquestSlice';
import {
  authentificationReducer,
  authentificationState
} from './slices/authentificationSlice';
import userReducer from './slices/userSlice';

import notificationReducer from './slices/notificationSlice';

const authentificationPersistConfig = {
  key: 'authentification',
  storage
};
const authentificationPersistedReducer = persistReducer(
  authentificationPersistConfig,
  authentificationReducer
);

const userPersistConfig = {
  key: 'user',
  storage
};
const userPersistedReducer = persistReducer(userPersistConfig, userReducer);

const store = configureStore({
  reducer: {
    quizzes: quizReducer,
    quizFlow: quizFlowReducer,
    worldConquest: worldConquestReducer,
    authentification: authentificationPersistedReducer,
    user: userPersistedReducer,
    notification: notificationReducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    })
});

const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState> & {
  authentification: authentificationState;
};
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();

export const API_GEOGAMES_URL: string =
  process.env.REACT_APP_API_GEOGAMES_URL || 'http://localhost:5000';

export { store, persistor };
