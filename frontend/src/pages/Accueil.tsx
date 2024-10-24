import React from 'react';
import { styled, Typography } from '@mui/material';
import CardCDM from '../components/card/CardCDM';
import QuizList from '../components/QuizList';
import bouchonQuizzesAbstract from '../bouchons/bouchonQuizzesAbstract';

const CategoryTitle = styled(Typography)(() => ({
  paddingBottom: 10,
  paddingTop: 40
}));

const Accueil = () => {
  return (
    <div>
      <CategoryTitle variant="h1" sx={{ paddingTop: 0 }}>
        Campagne solo
      </CategoryTitle>
      <CardCDM countriesMasteredNumber={180} />
      <CategoryTitle variant="h1">Récemment joués</CategoryTitle>
      <QuizList quizs={bouchonQuizzesAbstract} />
      <CategoryTitle variant="h1">Les quiz populaires</CategoryTitle>
      <CategoryTitle variant="h1">Mes quiz</CategoryTitle>
    </div>
  );
};
export default Accueil;
