import React, { useEffect, useState } from 'react';
import {
  Box,
  CircularProgress,
  styled,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useDispatch, useSelector } from 'react-redux';
import InsightsIcon from '@mui/icons-material/Insights';
import BackArrowButton from '../../components/button/BackArrowButton';
import GeoGamesDialog from '../../components/dialog/GeoGamesDialog';
import PrimaryButton from '../../components/button/PrimaryButton';
import SecondaryButton from '../../components/button/SecondaryButton';
import {
  quizFlowStore,
  fetchQuestionsClassic,
  clearQuestions
} from '../../store/slices/quizFlowSlice';
import { AppDispatch } from '../../store/store';
import CountdownTimer from '../../components/timer/CountdownTimer';

const BoxHeaderTitle = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 8,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem',
    flex: 6
  }
}));

const ScoreIcon = styled(InsightsIcon)(({ theme }: { theme: Theme }) => ({
  fontSize: '1.4rem',
  borderRadius: 10,
  justifySelf: 'end',
  alignSelf: 'end',
  padding: 2,
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.1rem',
    padding: 2
  }
}));

const BoxScore = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 2,
  display: 'flex',
  flexDirection: 'row',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column'
  }
}));

const TotalScore = styled(Typography)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  justifySelf: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem'
  }
}));

const ComparedScore = styled(Typography)(({ theme }: { theme: Theme }) => ({
  justifySelf: 'center',
  fontWeight: 'bold',
  marginLeft: '3px',
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.8rem'
  }
}));

const HeaderTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  justifySelf: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem'
  }
}));

const HeaderSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  justifySelf: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.9rem'
  }
}));

const QuizFlow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const dispatch: AppDispatch = useDispatch();

  const idQuiz = decodeURIComponent(location.pathname.split('/').pop() || '');
  const playerBestScore = 5000;
  const currentScore = 100000;
  const currentQuestion = 2;
  const totalQuestion = 10;
  const scoreComparedToBestScore =
    currentScore - (playerBestScore / totalQuestion) * (currentQuestion - 1);
  const { classicQuestions } = useSelector(quizFlowStore);

  //#region useStates
  const [modalLeaveQuiz, setModalLeaveQuiz] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);
  const [countdown, setCountdown] = useState<number | null>(null);

  //#region handle methods
  const handleBackClick = () => {
    setModalLeaveQuiz(true);
  };
  const handleModalLeaveQuiz = () => {
    dispatch(clearQuestions());
    navigate(-1);
  };
  const handleModalStayQuiz = () => {
    setModalLeaveQuiz(false);
  };

  const handleTimerComplete = () => {
    setCountdown(null);
    console.log('Timer terminé !');
  };
  //#endregion
  const scoreColor = () => {
    if (scoreComparedToBestScore > 0) return 'green';
    else if (scoreComparedToBestScore === 0) return 'grey';
    else if (scoreComparedToBestScore < 0) return 'orange';
    else return 'grey';
  };

  useEffect(() => {
    dispatch(
      fetchQuestionsClassic({
        idUser: 'tempId',
        idQuiz: idQuiz
      })
    );
  }, [dispatch]);

  useEffect(() => {
    if (classicQuestions.length > 0) {
      setIsLoading(false);
      const counter = 5;
      setCountdown(counter);
    }
  }, [classicQuestions]);

  //#region RenderComponents

  const renderModalLeaveQuiz = () => {
    return (
      <GeoGamesDialog
        open={modalLeaveQuiz}
        onClose={handleModalStayQuiz}
        title="Avertissement"
        PaperProps={{
          sx: {
            width: '400px',
            minHeight: '150px',
            [theme.breakpoints.down('sm')]: {
              width: '95%',
              minHeight: '150px',
              margin: 0,
              padding: 0
            }
          }
        }}
        actions={
          <Box width="100%" display="flex" flexDirection="row" gap={1}>
            <PrimaryButton size="large" fullWidth onClick={handleModalStayQuiz}>
              <Typography variant="button">Revenir au quiz</Typography>
            </PrimaryButton>
            <SecondaryButton
              size="large"
              fullWidth
              onClick={handleModalLeaveQuiz}
              sx={{ borderRadius: 30, boxShadow: 'none' }}
              variant="outlined"
            >
              <Typography variant="button">Quitter le quiz</Typography>
            </SecondaryButton>
          </Box>
        }
      >
        <Typography variant="body1">
          Voulez-vous vraiment quitter le quiz ?
        </Typography>
        <Typography variant="body1">
          Vous allez perdre toute votre progression.
        </Typography>
      </GeoGamesDialog>
    );
  };
  //#endregion
  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress size={80} />
      </Box>
    );
  }

  if (countdown !== null) {
    return (
      <CountdownTimer seconds={countdown} onComplete={handleTimerComplete} />
    );
  }
  return (
    <Box>
      <Box display="flex" alignContent="center">
        <Box alignContent="center" flex={2}>
          <BackArrowButton onClick={handleBackClick} />
        </Box>
        <BoxHeaderTitle>
          <HeaderTitle variant="h2">Capitales du monde</HeaderTitle>
          <HeaderSubtitle variant="h3">Question 1/8</HeaderSubtitle>
        </BoxHeaderTitle>
        <BoxScore>
          <Box alignItems="end" flex={1} display="flex">
            <ScoreIcon
              color="secondary"
              sx={{ backgroundColor: scoreColor() }}
            />
            <ComparedScore variant="body1" sx={{ color: scoreColor() }}>
              {scoreComparedToBestScore > 0
                ? `+${scoreComparedToBestScore}`
                : scoreComparedToBestScore}{' '}
            </ComparedScore>
          </Box>
          <Box alignContent="end" flex={1}>
            <TotalScore variant="h1">75467</TotalScore>
          </Box>
        </BoxScore>
      </Box>
      {renderModalLeaveQuiz()}
    </Box>
  );
};
export default QuizFlow;
