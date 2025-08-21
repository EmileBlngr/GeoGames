import React, { useEffect, useState } from 'react';
import { Box, LinearProgress, styled } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import BannerCountry from '../../components/banner/BannerCountry';
import {
  fetchCountry,
  worldConquestStore
} from '../../store/slices/worldConquestSlice';
import { AppDispatch } from '../../store/store';
import { continentsBase } from '../../utils/worldConquest';
import { backgroundGeoGames } from '../../assets/_export';
import { blue } from '../../theme';
import CardQuiz from '../../components/card/CardQuiz';
import { QuizLabelActionEnum } from '../../types/quiz';
import {
  clearQuizDetail,
  fetchQuizDetail,
  quizzesStore
} from '../../store/slices/quizSlice';
import QuizDetailDialog from '../../components/dialog/QuizDetailDialog';
import { IQuizWorldConquestSummary } from '../../types/worldConquest';

const BoxQuizList = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 30,
  paddingBottom: 30,
  justifyContent: 'center'
}));

const Country = () => {
  const location = useLocation();

  const segments = location.pathname.split('/');
  const continentName = decodeURIComponent(segments[segments.length - 2] || '');
  const countryName = decodeURIComponent(segments[segments.length - 1] || '');
  const dispatch: AppDispatch = useDispatch();

  const { country } = useSelector(worldConquestStore);
  const { quizDetail } = useSelector(quizzesStore);

  const [modalDetailQuizOpen, setModalDetailQuizOpen] =
    useState<boolean>(false);
  const countryBase = continentsBase
    .find(c => c.continentName.toLowerCase() === continentName.toLowerCase())
    ?.countries.find(
      c => c.countryName.toLowerCase() === countryName.toLowerCase()
    );

  const continentBase = continentsBase.find(
    c => c.continentName.toLowerCase() === continentName
  );

  useEffect(() => {
    dispatch(
      fetchCountry({
        idUser: 'tempId',
        countryName: countryName
      })
    );
  }, [dispatch]);

  const handleQuizDetailModalOpen = (idQuiz: string) => {
    dispatch(fetchQuizDetail({ idUser: 'testUserId', idQuiz: idQuiz }));
    setModalDetailQuizOpen(true);
  };

  const handleQuizDetailModalClose = () => {
    setModalDetailQuizOpen(false);
    dispatch(clearQuizDetail());
  };

  return (
    <Box sx={{ paddingBottom: 10 }}>
      {!country && (
        <Box paddingBlock={2}>
          <LinearProgress />
        </Box>
      )}
      <BannerCountry
        countryName={
          country?.countryName || countryBase?.countryName || countryName
        }
        continentName={continentName}
        quizzesMastered={country?.quizzesMastered || 0}
        totalQuizzes={country?.totalQuizzes || 0}
        picture={countryBase?.picture || backgroundGeoGames}
        layerColor={continentBase?.layerColor || blue}
        flag={countryBase?.flag}
      />
      <BoxQuizList>
        <QuizDetailDialog
          onClose={handleQuizDetailModalClose}
          open={modalDetailQuizOpen}
          quizDetail={quizDetail}
        />
        {country &&
          country.quizzes.map((quiz: IQuizWorldConquestSummary) => {
            return (
              <CardQuiz
                key={quiz.idQuiz}
                quizWorldConquest={quiz}
                quiz={undefined}
                actionName={QuizLabelActionEnum.Play}
                handleQuizAction={handleQuizDetailModalOpen}
              />
            );
          })}
      </BoxQuizList>
    </Box>
  );
};

export default Country;
