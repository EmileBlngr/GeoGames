import React, { useEffect } from 'react';
import { Snackbar, Alert, styled, Theme, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectNotification,
  hideNotification
} from '../store/slices/notificationSlice';
import { StatusEnum } from '../utils/constants';
import { geogamesBlue } from '../theme';

const StyledAlert = styled(Alert)(({ theme }: { theme: Theme }) => ({
  width: '100%',
  color: theme.palette.common.white,
  '& .MuiAlert-icon': {
    color: 'white'
  }
}));

const GlobalSnackbar = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { message, isOpen, messageType } = useSelector(selectNotification);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        dispatch(hideNotification());
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, dispatch]);

  const handleClose = () => {
    dispatch(hideNotification());
  };

  return (
    <Snackbar open={isOpen} autoHideDuration={5000} onClose={handleClose}>
      <StyledAlert
        onClose={handleClose}
        severity="error"
        sx={{
          backgroundColor:
            messageType === StatusEnum.Error
              ? theme.palette.error.main
              : messageType === StatusEnum.Success
                ? theme.palette.success.main
                : geogamesBlue
        }}
      >
        {message}
      </StyledAlert>
    </Snackbar>
  );
};

export default GlobalSnackbar;
