import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, styled, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../store/store';
import { userStore } from '../../store/slices/userSlice';
import CardProfile from '../../components/card/CardProfile';

const PageTitle = styled(Typography)(() => ({
  fontSize: '1.8rem'
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const Profile = () => {
  const location = useLocation();

  const segments = location.pathname.split('/');
  const playerProfileId = decodeURIComponent(
    segments[segments.length - 1] || ''
  );
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();

  const { user } = useSelector(userStore);

  return (
    <Box justifyItems="center">
      <Box width="80%">
        <CardProfile />
      </Box>
    </Box>
  );
};
export default Profile;
