import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { StatusEnum } from '../../utils/constants';

interface NotificationState {
  message: string | null;
  isOpen: boolean;
  messageType: StatusEnum | null;
}

const initialState: NotificationState = {
  message: null,
  isOpen: false,
  messageType: null
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    showNotification: (
      state,
      action: PayloadAction<{ status: StatusEnum; message: string }>
    ) => {
      state.messageType = action.payload.status;
      state.message = action.payload.message;
      state.isOpen = true;
    },
    hideNotification: state => {
      state.message = null;
      state.messageType = null;
      state.isOpen = false;
    }
  }
});

export const { showNotification, hideNotification } = notificationSlice.actions;

export const selectNotification = (state: {
  notification: NotificationState;
}) => state.notification;

export default notificationSlice.reducer;
