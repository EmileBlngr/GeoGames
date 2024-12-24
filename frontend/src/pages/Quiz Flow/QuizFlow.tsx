import React, { useState } from 'react';
import { Box, styled, Typography, useTheme } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import InsightsIcon from '@mui/icons-material/Insights';
import BackArrowButton from '../../components/button/BackArrowButton';
import GeoGamesDialog from '../../components/dialog/GeoGamesDialog';
import PrimaryButton from '../../components/button/PrimaryButton';
import SecondaryButton from '../../components/button/SecondaryButton';

const BoxHeaderTitle = styled(Box)(() => ({
  flex: 8,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center'
}));

const ScoreIcon = styled(InsightsIcon)(() => ({
  fontSize: '1.4rem',
  borderRadius: 5,
  justifySelf: 'end',
  alignSelf: 'end',
  padding: 2
}));

const QuizFlow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();

  const idQuiz = decodeURIComponent(location.pathname.split('/').pop() || '');
  const playerBestScore = 5000;
  const currentScore = 0;
  const currentQuestion = 1;
  const totalQuestion = 10;
  const scoreComparedToBestScore =
    currentScore - (playerBestScore / totalQuestion) * (currentQuestion - 1);
  //   const { quizQuestions } = useSelector(quizFlowStore);
  const [modalLeaveQuiz, setModalLeaveQuiz] = useState<boolean>(false);

  //#region handle methods
  const handleBackClick = () => {
    setModalLeaveQuiz(true);
  };
  const handleModalLeaveQuiz = () => {
    navigate(-1);
  };
  const handleModalStayQuiz = () => {
    setModalLeaveQuiz(false);
  };
  //#endregion
  const scoreColor = () => {
    if (scoreComparedToBestScore > 0) return 'green';
    else if (scoreComparedToBestScore === 0) return 'grey';
    else if (scoreComparedToBestScore < 0) return 'orange';
    else return 'grey';
  };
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

  return (
    <Box>
      <Box display="flex" alignContent="center">
        <Box alignContent="center" flex={2}>
          <BackArrowButton onClick={handleBackClick} />
        </Box>
        <BoxHeaderTitle>
          <Typography variant="h2" justifySelf="center">
            Capitales du monde
          </Typography>
          <Typography variant="h3" justifySelf="center">
            Question 1/8
          </Typography>
        </BoxHeaderTitle>
        <Box alignItems="end" flex={1} display="flex">
          <ScoreIcon color="secondary" sx={{ backgroundColor: scoreColor() }} />
          <Typography
            variant="body1"
            justifySelf="center"
            color={scoreColor()}
            fontWeight="bold"
            marginLeft="3px"
          >
            {scoreComparedToBestScore > 0
              ? `+${scoreComparedToBestScore}`
              : scoreComparedToBestScore}{' '}
          </Typography>
        </Box>
        <Box alignContent="end" flex={1}>
          <Typography variant="h1" flex={1} justifySelf="center">
            75467
          </Typography>{' '}
        </Box>
      </Box>
      {renderModalLeaveQuiz()}
    </Box>
  );
};
export default QuizFlow;
