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
  quizzesStore
} from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';
import CardQuizAction from '../components/card/CardQuizAction';
import { userStore } from '../store/slices/userSlice';

const CategoryTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const Home = () => {
  const dispatch: AppDispatch = useDispatch();
  const { user } = useSelector(userStore);

  const { recentlyPlayedQuizzes, loadingRecentlyPlayedQuizzes } =
    useSelector(quizzesStore);
  const { mostPopularQuizzes, loadingMostPopularQuizzes } =
    useSelector(quizzesStore);
  const { myQuizzes, loadingMyQuizzes } = useSelector(quizzesStore);

  useEffect(() => {
    dispatch(fetchRecentlyPlayedQuizzes({ idUser: user?.id ?? '', limit: 8 }));
    dispatch(fetchMostPopularQuizzes({ idUser: user?.id ?? '', limit: 8 }));
    dispatch(fetchMyQuizzes({ idUser: user?.id ?? '', limit: 6 }));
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
