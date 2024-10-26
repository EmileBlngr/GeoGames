import React, { useEffect } from 'react';
import { Box, styled, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import CardCDM from '../components/card/CardCDM';
import QuizList from '../components/QuizList';
import bouchonQuizzesAbstract from '../bouchons/bouchonQuizzesAbstract';
import { QuizLabelActionEnum } from '../types/quiz';
import {
  fetchRecentlyPlayedQuizzes,
  selectQuizzes
} from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';

const CategoryTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const Accueil = () => {
  const dispatch: AppDispatch = useDispatch();
  const idUser = '19a8c642-3156-4c4e-a244-5384e4a6df69';
  const { recentlyPlayedQuizzes, loadingRecentlyPlayedQuizzes } =
    useSelector(selectQuizzes);

  useEffect(() => {
    dispatch(fetchRecentlyPlayedQuizzes({ idUser, limit: 8 }));
  }, [dispatch]);

  return (
    <div>
      <CategoryTitle variant="h1" sx={{ paddingTop: 0 }}>
        Campagne solo
      </CategoryTitle>
      <CardCDM countriesMasteredNumber={180} />
      <CategoryTitle variant="h1">Récemment joués</CategoryTitle>
      {!recentlyPlayedQuizzes || loadingRecentlyPlayedQuizzes ? (
        <Box>Load</Box>
      ) : (
        <QuizList
          limit={8}
          quizs={recentlyPlayedQuizzes}
          actionName={QuizLabelActionEnum.PlayAgain}
        />
      )}

      <CategoryTitle variant="h1">Les quiz populaires</CategoryTitle>
      <QuizList
        limit={8}
        quizs={bouchonQuizzesAbstract}
        actionName={QuizLabelActionEnum.Play}
      />
      <CategoryTitle variant="h1">Mes quiz</CategoryTitle>
      <QuizList
        limit={8}
        quizs={bouchonQuizzesAbstract}
        actionName={QuizLabelActionEnum.ShowDetail}
      />
    </div>
  );
};
export default Accueil;
