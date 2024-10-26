import React from 'react';
import { Box, styled } from '@mui/material';
import { IQuizAbstract, QuizLabelActionEnum } from '../types/quiz';
import CardQuiz from './card/CardQuiz';

interface IQuizListProps {
  quizs: IQuizAbstract[];
  limit?: number;
  actionName: QuizLabelActionEnum;
}

const BoxQuizList = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 30
}));

const QuizList = ({ quizs, limit, actionName }: IQuizListProps) => {
  const displayedQuizzes = limit ? quizs.slice(0, limit) : quizs; // Limit the amount of quizzes displayed

  return (
    <BoxQuizList>
      {displayedQuizzes.map(quiz => {
        return (
          <CardQuiz quiz={quiz} key={quiz.idQuiz} actionName={actionName} />
        );
      })}
    </BoxQuizList>
  );
};
export default QuizList;
