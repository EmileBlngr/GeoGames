import React, { useEffect } from 'react';
import { Box, LinearProgress, styled, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import QuizList from '../components/QuizList';
import { QuizLabelActionEnum } from '../types/quiz';
import { fetchMyQuizzes, selectQuizzes } from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';
import CardQuizAction from '../components/card/CardQuizAction';
import PrimaryButton from '../components/button/PrimaryButton';

const PageTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));
const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const MyQuizzes = () => {
  const dispatch: AppDispatch = useDispatch();
  const idUser = '19a8c642-3156-4c4e-a244-5384e4a6df69';
  const { myQuizzes, loadingMyQuizzes } = useSelector(selectQuizzes);

  useEffect(() => {
    dispatch(fetchMyQuizzes({ idUser, limit: 6 }));
  }, [dispatch]);

  return (
    <Box sx={{ paddingBottom: 10 }}>
      <PageTitle variant="h1" sx={{ paddingTop: 0 }}>
        Mes quiz
      </PageTitle>
      <PageSubtitle variant="h2">Recherche rapide</PageSubtitle>
      <PrimaryButton size="large" fullWidth>
        Créer un nouveau quiz
      </PrimaryButton>
      {!myQuizzes || loadingMyQuizzes ? (
        <LinearProgress />
      ) : (
        <QuizList
          limit={6}
          quizs={myQuizzes}
          actionName={QuizLabelActionEnum.ShowDetail}
          additionalCards={[
            <CardQuizAction actionName="GoToMyQuizzes" key="GoToMyQuizzes" />,
            <CardQuizAction actionName="CreateQuiz" key="CreateQuiz" />
          ]}
        />
      )}
    </Box>
  );
};
export default MyQuizzes;
