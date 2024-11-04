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
import {
  IFiltersQuiz,
  IQuizAbstract,
  QuizLabelActionEnum
} from '../types/quiz';
import {
  fetchMostPopularQuizzes,
  fetchNewQuizzes,
  fetchQuizzes,
  selectQuizzes
} from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';
import ControlledTextField from '../components/forms/ControlledTextField';
import PrimaryIconButton from '../components/button/PrimaryIconButton';
import { defaultFilters } from '../utils/filters';
import FiltersDialog from '../components/dialog/FiltersDialog';
import EmptyMessage from '../components/label/EmptyMessage';
import GeoGamesPagination from '../components/GeogamesPagination';

const PageTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const CategoryTitle = styled(Typography)(() => ({
  paddingBottom: 10,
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
  const { quizzes, loadingQuizzes, totalQuizzes } = useSelector(selectQuizzes);

  const { control, watch } = useForm();
  const [isOpenFiltersModal, setOpenFiltersModal] = useState<boolean>(false);
  const [isFilterActivated, setFilterActivated] = useState<boolean>(false);
  const [filters, setFilters] = useState<IFiltersQuiz>(defaultFilters);

  const [page, setPage] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(20);
  const [quizzesAmount, setQuizzesAmount] = useState(0);
  const [quizzesFiltered, setQuizzesFiltered] = useState<IQuizAbstract[]>([]);

  useEffect(() => {
    dispatch(fetchMostPopularQuizzes({ idUser, limit: 8 }));
    dispatch(fetchNewQuizzes({ idUser, limit: 8 }));
  }, [dispatch]);

  useEffect(() => {
    if (isFilterActivated) {
      dispatch(
        fetchQuizzes({
          idUser,
          page,
          pageSize,
          filters
        })
      );
    }
  }, [filters, page]);

  useEffect(() => {
    setQuizzesAmount(totalQuizzes);
    setQuizzesFiltered(quizzes);
  }, [quizzes]);

  const handleModalFiltersClose = () => {
    setOpenFiltersModal(false);
  };

  const handleApplyFilters = (newFilters: IFiltersQuiz) => {
    newFilters.title = watch('title-filter');
    setQuizzesAmount(0);
    setPage(0);
    setFilters(newFilters);
    setFilterActivated(true);
  };

  const handleUpdateTitle = () => {
    setFilters(prevFilters => ({
      ...prevFilters,
      title: watch('title-filter')
    }));
    setQuizzesAmount(0);
    setFilterActivated(true);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setPageSize(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  //#region RenderQuizzesList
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

  const renderQuizzesFiltered = () => {
    if (loadingQuizzes) return <LinearProgress />;
    if (quizzesFiltered.length === 0)
      return (
        <Box sx={{ mt: 5 }}>
          <EmptyMessage label="Aucun quiz ne correspond" />
        </Box>
      );
    return (
      <>
        <QuizList
          limit={pageSize}
          quizs={quizzesFiltered}
          actionName={QuizLabelActionEnum.Play}
        />
        <GeoGamesPagination
          component="div"
          count={quizzesAmount}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={pageSize}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </>
    );
  };
  //#endregion
  return (
    <Box sx={{ paddingBottom: 10 }}>
      <FiltersDialog
        onClose={() => handleModalFiltersClose()}
        open={isOpenFiltersModal}
        onApplyFilters={handleApplyFilters}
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
          fieldName="title-filter"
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
            onClick={() => handleUpdateTitle()}
          >
            <SearchIcon />
          </PrimaryIconButton>
        </Tooltip>
      </SearchBox>
      {!isFilterActivated ? (
        <>
          <Box sx={{ mt: 3 }}>
            <CategoryTitle variant="h1">Les quiz populaires</CategoryTitle>
            {renderMostPopularQuizzes()}
          </Box>
          <Box sx={{ mt: 5 }}>
            <CategoryTitle variant="h1">Nouveautés</CategoryTitle>
            {renderNewQuizzes()}
          </Box>
        </>
      ) : (
        <Box sx={{ mt: 3 }}>
          <CategoryTitle variant="h1" sx={{ pb: 0 }}>
            Résultats ({quizzesAmount} quiz)
          </CategoryTitle>
          <CategoryTitle sx={{ pt: 0 }}>
            ({page * pageSize + 1}-
            {quizzesAmount > pageSize && quizzesAmount > pageSize * (page + 1)
              ? pageSize * (page + 1)
              : quizzesAmount}{' '}
            sur {quizzesAmount} quiz)
          </CategoryTitle>
          {renderQuizzesFiltered()}
        </Box>
      )}
    </Box>
  );
};
export default MyQuizzes;
