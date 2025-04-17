import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, styled, Theme, Typography, Link, Grid2 } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../store/store';
import { fetchProfile, userStore } from '../../store/slices/userSlice';
import CardProfile from '../../components/card/CardProfile';
import { firstBadge, secondBadge, thirdBadge } from '../../assets/_export';

const CategoryTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const BoxTopThreeLine = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: 'flex',
  alignItems: 'center',
  paddingBlock: 10,
  [theme.breakpoints.down('sm')]: {
    paddingBlock: 7
  }
}));

const ScoreTopThree = styled(Typography)(() => ({
  marginLeft: 'auto',
  paddingRight: 15,
  fontWeight: 'bold'
}));

const BadgeIcon = styled('img')(() => ({
  objectFit: 'contain',
  maxHeight: 30,
  paddingRight: 10
}));

const Profile = () => {
  const location = useLocation();

  const segments = location.pathname.split('/');
  const playerUsername = decodeURIComponent(
    segments[segments.length - 1] || ''
  );
  console.log(playerUsername);
  const dispatch: AppDispatch = useDispatch();

  // const { user } = useSelector(userStore);
  const { userProfile } = useSelector(userStore);

  useEffect(() => {
    dispatch(fetchProfile({ username: playerUsername }));
  }, []);
  return (
    <Box justifyItems="center" pb={10}>
      <Box width="80%">
        <CardProfile user={userProfile} />
        <CategoryTitle variant="h1">Meilleures performances</CategoryTitle>
        <Box flex={1}>
          {[firstBadge, secondBadge, thirdBadge].map((badge, index) => (
            <BoxTopThreeLine key={Math.random()}>
              <BadgeIcon src={badge} alt={`badge_${index + 1}_icon`} />
              <>
                <Typography variant="body2">
                  {userProfile?.topRankedQuizzesPlayed[index]
                    ? userProfile?.topRankedQuizzesPlayed[index].quizName
                    : '-'}
                </Typography>
                <ScoreTopThree variant="body2">
                  {userProfile?.topRankedQuizzesPlayed[index]
                    ? userProfile?.topRankedQuizzesPlayed[index].bestScore
                    : '-'}
                </ScoreTopThree>
              </>
            </BoxTopThreeLine>
          ))}
        </Box>
        <CategoryTitle variant="h1">Quizs créés</CategoryTitle>
        {userProfile?.quizzesCreated?.length ? (
          <Grid2 container spacing={2} component="div">
            {userProfile?.quizzesCreated.map(quiz => (
              <Grid2 key={quiz.quizId} component="div">
                <Link
                  href="#t"
                  underline="hover"
                  sx={{
                    display: 'block',
                    fontSize: '1rem',
                    color: 'primary.main'
                  }}
                >
                  {quiz.quizName}
                </Link>
              </Grid2>
            ))}
          </Grid2>
        ) : (
          <Typography variant="body2">
            Aucun quiz créé pour l’instant.
          </Typography>
        )}
      </Box>
    </Box>
  );
};
export default Profile;
