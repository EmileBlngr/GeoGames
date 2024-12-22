import React, { JSX } from 'react';
import { Box, styled } from '@mui/material';
import { IQuizSummary, QuizLabelActionEnum } from '../types/quiz';
import CardQuiz from './card/CardQuiz';

interface IQuizListProps {
  quizs: IQuizSummary[];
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
  const displayedQuizzes = limit ? quizs.slice(0, limit) : quizs;

  return (
    <BoxQuizList>
      {displayedQuizzes.map(quiz => {
        return (
          <CardQuiz
            key={quiz.idQuiz}
            quizWorldConquest={undefined}
            quiz={quiz}
            actionName={actionName}
          />
        );
      })}
      {additionalCards}
    </BoxQuizList>
  );
};
export default QuizList;
