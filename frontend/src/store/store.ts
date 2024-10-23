import { configureStore } from '@reduxjs/toolkit';

// Ici, vous pouvez ajouter vos reducers
const store = configureStore({
  reducer: {
    // Ajouter ici vos slices de reducers
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
