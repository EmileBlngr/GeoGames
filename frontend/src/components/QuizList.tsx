import React, { JSX, useState } from 'react';
import { Box, styled } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { IQuizSummary, QuizLabelActionEnum } from '../types/quiz';
import CardQuiz from './card/CardQuiz';
import QuizDetailDialog from './dialog/QuizDetailDialog';
import {
  clearQuizDetail,
  fetchQuizDetail,
  quizzesStore
} from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';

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
  const { quizDetail } = useSelector(quizzesStore);

  const [modalDetailQuizOpen, setModalDetailQuizOpen] =
    useState<boolean>(false);
  const dispatch: AppDispatch = useDispatch();

  const handleModalOpen = (idQuiz: string) => {
    dispatch(fetchQuizDetail({ idUser: 'testUserId', idQuiz: idQuiz }));
    setModalDetailQuizOpen(true);
  };

  const handleModalClose = () => {
    setModalDetailQuizOpen(false);
    dispatch(clearQuizDetail());
  };
  return (
    <BoxQuizList>
      <QuizDetailDialog
        onClose={handleModalClose}
        open={modalDetailQuizOpen}
        quizDetail={quizDetail}
      />
      {displayedQuizzes.map(quiz => {
        return (
          <CardQuiz
            key={quiz.idQuiz}
            quizWorldConquest={undefined}
            quiz={quiz}
            actionName={actionName}
            handleQuizAction={handleModalOpen}
          />
        );
      })}
      {additionalCards}
    </BoxQuizList>
  );
};
export default QuizList;
