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
import QuizList from '../components/QuizList';
import { IFiltersQuiz, QuizLabelActionEnum } from '../types/quiz';
import {
  fetchMostPopularQuizzes,
  fetchNewQuizzes,
  selectQuizzes
} from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';
import ControlledTextField from '../components/forms/ControlledTextField';
import PrimaryIconButton from '../components/button/PrimaryIconButton';
import { defaultFilters } from '../utils/filters';
import FiltersDialog from '../components/dialog/FiltersDialog';

const PageTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const CategoryTitle = styled(Typography)(() => ({
  paddingBottom: 5,
  paddingTop: 5
}));

const SearchBox = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  paddingBottom: 20
}));

const MyQuizzes = () => {
  const dispatch: AppDispatch = useDispatch();
  const idUser = '19a8c642-3156-4c4e-a244-5384e4a6df69';
  const { mostPopularQuizzes, loadingMostPopularQuizzes } =
    useSelector(selectQuizzes);
  const { newQuizzes, loadingNewQuizzes } = useSelector(selectQuizzes);
  const { control, watch } = useForm();
  const [isOpenFiltersModal, setOpenFiltersModal] = useState<boolean>(false);
  const [isAnyFilterActivated, setFilterActivated] = useState<boolean>(false);
  const [filters, setFilters] = useState<IFiltersQuiz>(defaultFilters);
  const searchValue = watch('my-quizzes-search');
  // const [quizzesFiltered, setQuizzesFiltered] = useState<IQuizAbstract[]>([]);

  useEffect(() => {
    dispatch(fetchMostPopularQuizzes({ idUser, limit: 8 }));
    dispatch(fetchNewQuizzes({ idUser, limit: 8 }));
  }, [dispatch]);

  const renderMostPopularQuizzes = () => {
    if (loadingMostPopularQuizzes) return <LinearProgress />;
    return (
      <QuizList
        limit={8}
        quizs={mostPopularQuizzes}
        actionName={QuizLabelActionEnum.ShowDetail}
      />
    );
  };

  const handleModalFiltersClose = () => {
    setOpenFiltersModal(false);
  };

  const renderNewQuizzes = () => {
    if (loadingNewQuizzes) return <LinearProgress />;
    return (
      <QuizList
        limit={8}
        quizs={newQuizzes}
        actionName={QuizLabelActionEnum.ShowDetail}
      />
    );
  };
  return (
    <Box sx={{ paddingBottom: 10 }}>
      <FiltersDialog
        onClose={() => handleModalFiltersClose()}
        open={isOpenFiltersModal}
      />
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
            onClick={() => setOpenFiltersModal(true)}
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
        <Tooltip title="Lancer la recherche" arrow>
          <PrimaryIconButton
            color="primary"
            aria-label="search-quiz"
            size="medium"
          >
            <SearchIcon />
          </PrimaryIconButton>
        </Tooltip>
      </SearchBox>
      {!isAnyFilterActivated ? (
        <>
          <Box sx={{ mt: 5 }}>
            <CategoryTitle variant="h1">Les quiz populaires</CategoryTitle>
            {renderMostPopularQuizzes()}
          </Box>
          <Box sx={{ mt: 5 }}>
            <CategoryTitle variant="h1">Nouveautés</CategoryTitle>
            {renderNewQuizzes()}
          </Box>
        </>
      ) : null}
    </Box>
  );
};
export default MyQuizzes;
