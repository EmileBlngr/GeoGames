import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, styled, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../store/store';
import { fetchProfile, userStore } from '../../store/slices/userSlice';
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
  const playerUsername = decodeURIComponent(
    segments[segments.length - 1] || ''
  );
  console.log(playerUsername);
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();

  // const { user } = useSelector(userStore);
  const { userProfile } = useSelector(userStore);

  useEffect(() => {
    dispatch(fetchProfile({ username: playerUsername }));
  }, []);
  return (
    <Box justifyItems="center">
      <Box width="80%">
        <CardProfile user={userProfile} />
      </Box>
    </Box>
  );
};
export default Profile;
