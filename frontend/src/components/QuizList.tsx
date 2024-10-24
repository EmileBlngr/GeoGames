import React from 'react';
import { Box, styled } from '@mui/material';
import { IQuizAbstract } from '../types/quiz';
import CardQuiz from './card/CardQuiz';

interface IQuizListProps {
  quizs: IQuizAbstract[];
}

const BoxQuizList = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 30
}));

const QuizList = ({ quizs }: IQuizListProps) => {
  return (
    <BoxQuizList>
      {quizs.map(quiz => {
        return <CardQuiz quiz={quiz} key={quiz.idQuiz} />;
      })}
    </BoxQuizList>
  );
};
export default QuizList;
