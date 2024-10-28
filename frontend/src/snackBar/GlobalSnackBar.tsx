import React, { useEffect } from 'react';
import { Snackbar, Alert, styled, Theme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectNotification,
  hideNotification
} from '../store/slices/notificationSlice';

const StyledAlert = styled(Alert)(({ theme }: { theme: Theme }) => ({
  width: '100%',
  backgroundColor: theme.palette.error.main,
  color: theme.palette.common.white,
  '& .MuiAlert-icon': {
    color: 'white'
  }
}));

const GlobalSnackbar = () => {
  const dispatch = useDispatch();
  const { message, isOpen } = useSelector(selectNotification);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        dispatch(hideNotification());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, dispatch]);

  const handleClose = () => {
    dispatch(hideNotification());
  };

  return (
    <Snackbar open={isOpen} autoHideDuration={3000} onClose={handleClose}>
      <StyledAlert onClose={handleClose} severity="error" sx={{}}>
        {message}
      </StyledAlert>
    </Snackbar>
  );
};

export default GlobalSnackbar;
