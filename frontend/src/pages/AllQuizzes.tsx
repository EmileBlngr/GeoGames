import React, { useEffect, useState } from 'react';
import {
  Box,
  LinearProgress,
  styled,
  Tooltip,
  Typography
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShuffleIcon from '@mui/icons-material/Shuffle';
import TuneIcon from '@mui/icons-material/Tune';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import QuizList from '../components/QuizList';
import { IQuizAbstract, QuizLabelActionEnum } from '../types/quiz';
import {
  fetchMostPopularQuizzes,
  selectQuizzes
} from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';
import ControlledTextField from '../components/forms/ControlledTextField';
import PrimaryIconButton from '../components/button/PrimaryIconButton';
import EmptyMessage from '../components/label/EmptyMessage';

const PageTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));
const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const SearchBox = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  paddingBottom: 20
}));

const MyQuizzes = () => {
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();
  const idUser = '19a8c642-3156-4c4e-a244-5384e4a6df69';
  const { mostPopularQuizzes, loadingMostPopularQuizzes } =
    useSelector(selectQuizzes);
  const { control, watch } = useForm();
  const searchValue = watch('my-quizzes-search');
  const [quizzesFiltered, setQuizzesFiltered] = useState<IQuizAbstract[]>([]);

  useEffect(() => {
    dispatch(fetchMostPopularQuizzes({ idUser, limit: 8 }));
  }, [dispatch]);

  const renderQuizContent = () => {
    if (loadingMostPopularQuizzes) return <LinearProgress />;
    if (!mostPopularQuizzes)
      return (
        <Box sx={{ mt: 5 }}>
          <EmptyMessage
            label="Vous n'avez aucun quiz"
            linkLabel="Créez-en un maintenant !"
            linkAction={() => navigate('/creation-quiz')}
          />
        </Box>
      );
    if (searchValue && quizzesFiltered.length === 0)
      return (
        <Box sx={{ mt: 5 }}>
          <EmptyMessage
            label="Aucun quiz ne correspond"
            linkLabel="Créez-en un maintenant !"
            linkAction={() => navigate('/creation-quiz')}
          />
        </Box>
      );
    return (
      <QuizList
        limit={6}
        quizs={mostPopularQuizzes}
        actionName={QuizLabelActionEnum.ShowDetail}
      />
    );
  };

  return (
    <Box sx={{ paddingBottom: 10 }}>
      <PageTitle variant="h1" sx={{ paddingTop: 0 }}>
        Tous les quiz
      </PageTitle>
      <PageSubtitle variant="h2">Recherche rapide</PageSubtitle>
      <SearchBox>
        <Tooltip title="Lancer un quiz aléatoire" arrow>
          <PrimaryIconButton
            color="primary"
            aria-label="search-quiz"
            size="medium"
          >
            <ShuffleIcon />
          </PrimaryIconButton>
        </Tooltip>
        <Tooltip title="Utiliser des filtres personnalisés" arrow>
          <PrimaryIconButton
            color="primary"
            aria-label="search-quiz"
            size="medium"
          >
            <TuneIcon />
          </PrimaryIconButton>
        </Tooltip>
        <ControlledTextField
          type="text"
          size="medium"
          variant="outlined"
          control={control}
          placeholder="Titre du quiz"
          fieldName="my-quizzes-search"
          defaultValue=""
          slotProps={{
            inputLabel: {
              sx: {
                color: 'rgba(0, 0, 0, 0.3)'
              }
            }
          }}
          sx={{ flex: 20 }}
        />
        <PrimaryIconButton
          color="primary"
          aria-label="search-quiz"
          size="medium"
        >
          <SearchIcon />
        </PrimaryIconButton>
      </SearchBox>
      <Box sx={{ mt: 5 }}>{renderQuizContent()}</Box>
    </Box>
  );
};
export default MyQuizzes;
