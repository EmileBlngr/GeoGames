import React, { JSX } from 'react';
import { Box, styled } from '@mui/material';
import { IQuizAbstract, QuizLabelActionEnum } from '../types/quiz';
import CardQuiz from './card/CardQuiz';

interface IQuizListProps {
  quizs: IQuizAbstract[];
  limit?: number;
  actionName: QuizLabelActionEnum;
  additionalCards?: JSX.Element[];
}

const BoxQuizList = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 30,
  paddingBottom: 30,
  justifyContent: 'center'
}));

const QuizList = ({
  quizs,
  limit,
  actionName,
  additionalCards
}: IQuizListProps) => {
  console.log(quizs);
  const displayedQuizzes = limit ? quizs.slice(0, limit) : quizs;

  return (
    <BoxQuizList>
      {displayedQuizzes.map(quiz => {
        return (
          <CardQuiz quiz={quiz} key={quiz.idQuiz} actionName={actionName} />
        );
      })}
      {additionalCards}
    </BoxQuizList>
  );
};
export default QuizList;
