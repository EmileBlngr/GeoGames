import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, styled, Theme, Typography, Link } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../store/store';
import { fetchProfile, userStore } from '../../store/slices/userSlice';
import CardProfile from '../../components/card/CardProfile';
import { firstBadge, secondBadge, thirdBadge } from '../../assets/_export';
import { geogamesBlue } from '../../theme';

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
  const dispatch: AppDispatch = useDispatch();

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
                {userProfile?.topRankedQuizzesPlayed[index] ? (
                  <Link
                    variant="body2"
                    href="#t"
                    underline="hover"
                    sx={{
                      display: 'block',
                      fontSize: '1rem',
                      color: geogamesBlue,
                      textDecoration: 'underline'
                    }}
                  >
                    {userProfile?.topRankedQuizzesPlayed[index].quizName}
                  </Link>
                ) : (
                  <Typography variant="body2">-</Typography>
                )}

                <ScoreTopThree variant="body2">
                  {userProfile?.topRankedQuizzesPlayed[index]
                    ? (() => {
                        const quiz = userProfile.topRankedQuizzesPlayed[index];
                        const { bestScore, ranking, totalPlayerAmount } = quiz;

                        if (
                          bestScore !== undefined &&
                          ranking !== undefined &&
                          totalPlayerAmount
                        ) {
                          const percent = (
                            (ranking * 100) /
                            totalPlayerAmount
                          ).toFixed(2);
                          return `${bestScore} - Top #${ranking} (${percent}%) / ${totalPlayerAmount} joueurs`;
                        } else {
                          return '-';
                        }
                      })()
                    : '-'}
                </ScoreTopThree>
              </>
            </BoxTopThreeLine>
          ))}
        </Box>
        <CategoryTitle variant="h1">Quizs créés</CategoryTitle>
        {userProfile?.quizzesCreated?.length ? (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {userProfile?.quizzesCreated.map(quiz => (
              <Box
                key={quiz.quizId}
                sx={{
                  flex: '1 0 45%',
                  minWidth: '250px'
                }}
              >
                <Link
                  href="#t"
                  underline="hover"
                  sx={{
                    display: 'block',
                    fontSize: '1rem',
                    color: geogamesBlue,
                    textDecoration: 'underline'
                  }}
                >
                  {quiz.quizName}
                </Link>
              </Box>
            ))}
          </Box>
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
