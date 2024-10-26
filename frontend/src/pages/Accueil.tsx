import React from 'react';
import { styled, Typography } from '@mui/material';
import CardCDM from '../components/card/CardCDM';
import QuizList from '../components/QuizList';
import bouchonQuizzesAbstract from '../bouchons/bouchonQuizzesAbstract';
import { QuizLabelActionEnum } from '../types/quiz';

const CategoryTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const Accueil = () => {
  return (
    <div>
      <CategoryTitle variant="h1" sx={{ paddingTop: 0 }}>
        Campagne solo
      </CategoryTitle>
      <CardCDM countriesMasteredNumber={180} />
      <CategoryTitle variant="h1">Récemment joués</CategoryTitle>
      <QuizList
        limit={8}
        quizs={bouchonQuizzesAbstract}
        actionName={QuizLabelActionEnum.PlayAgain}
      />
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
