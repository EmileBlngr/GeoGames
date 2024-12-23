import React, { useEffect } from 'react';
import { Box, LinearProgress, styled, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import CardWorldConquest from '../components/card/CardWorldConquest';
import QuizList from '../components/QuizList';
import { QuizLabelActionEnum } from '../types/quiz';
import {
  fetchMostPopularQuizzes,
  fetchMyQuizzes,
  fetchRecentlyPlayedQuizzes,
  selectQuizzes
} from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';
import CardQuizAction from '../components/card/CardQuizAction';

const CategoryTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const Home = () => {
  const dispatch: AppDispatch = useDispatch();
  const idUser = '19a8c642-3156-4c4e-a244-5384e4a6df69';

  const { recentlyPlayedQuizzes, loadingRecentlyPlayedQuizzes } =
    useSelector(selectQuizzes);
  const { mostPopularQuizzes, loadingMostPopularQuizzes } =
    useSelector(selectQuizzes);
  const { myQuizzes, loadingMyQuizzes } = useSelector(selectQuizzes);

  useEffect(() => {
    dispatch(fetchRecentlyPlayedQuizzes({ idUser, limit: 8 }));
    dispatch(fetchMostPopularQuizzes({ idUser, limit: 8 }));
    dispatch(fetchMyQuizzes({ idUser, limit: 6 }));
  }, [dispatch]);

  return (
    <Box sx={{ paddingBottom: 10 }}>
      <CategoryTitle variant="h1" sx={{ paddingTop: 0 }}>
        Campagne solo
      </CategoryTitle>
      <CardWorldConquest countriesMasteredNumber={180} />
      <CategoryTitle variant="h1">Récemment joués</CategoryTitle>
      {!recentlyPlayedQuizzes || loadingRecentlyPlayedQuizzes ? (
        <LinearProgress />
      ) : (
        <QuizList
          limit={8}
          quizs={recentlyPlayedQuizzes}
          actionName={QuizLabelActionEnum.PlayAgain}
        />
      )}

      <CategoryTitle variant="h1">Les quiz populaires</CategoryTitle>
      {!mostPopularQuizzes || loadingMostPopularQuizzes ? (
        <LinearProgress />
      ) : (
        <QuizList
          limit={8}
          quizs={mostPopularQuizzes}
          actionName={QuizLabelActionEnum.Play}
        />
      )}
      <CategoryTitle variant="h1">Mes quiz</CategoryTitle>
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
export default Home;
