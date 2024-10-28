import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NotificationState {
  message: string | null;
  isOpen: boolean;
}

const initialState: NotificationState = {
  message: null,
  isOpen: false
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    showNotification: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
      state.isOpen = true;
    },
    hideNotification: state => {
      state.message = null;
      state.isOpen = false;
    }
  }
});

export const { showNotification, hideNotification } = notificationSlice.actions;

export const selectNotification = (state: {
  notification: NotificationState;
}) => state.notification;

export default notificationSlice.reducer;
