import React, { useEffect, useState } from 'react';
import { Box, LinearProgress, styled, Typography } from '@mui/material';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import SearchIcon from '@mui/icons-material/Search';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import QuizList from '../components/QuizList';
import { IQuizAbstract, QuizLabelActionEnum } from '../types/quiz';
import { fetchMyQuizzes, selectQuizzes } from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';
import PrimaryButton from '../components/button/PrimaryButton';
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
  const { myQuizzes, loadingMyQuizzes } = useSelector(selectQuizzes);
  const { control, watch } = useForm();
  const searchValue = watch('my-quizzes-search');
  const [quizzesFiltered, setQuizzesFiltered] = useState<IQuizAbstract[]>([]);

  useEffect(() => {
    if (myQuizzes) {
      setQuizzesFiltered(
        myQuizzes.filter(quiz => {
          return quiz.title.toLowerCase().includes(searchValue);
        })
      );
    }
  }, [searchValue, myQuizzes]);

  useEffect(() => {
    dispatch(fetchMyQuizzes({ idUser, limit: 6 }));
  }, [dispatch]);

  const renderQuizContent = () => {
    if (loadingMyQuizzes) return <LinearProgress />;
    if (!myQuizzes)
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
        quizs={quizzesFiltered}
        actionName={QuizLabelActionEnum.ShowDetail}
      />
    );
  };

  return (
    <Box sx={{ paddingBottom: 10 }}>
      <PageTitle variant="h1" sx={{ paddingTop: 0 }}>
        Mes quiz
      </PageTitle>
      <PageSubtitle variant="h2">Recherche rapide</PageSubtitle>
      <SearchBox>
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

      <PrimaryButton
        size="large"
        fullWidth
        onClick={() => navigate('/creation-quiz')}
      >
        <AddOutlinedIcon fontSize="large" sx={{ mr: 2 }} />
        <Typography variant="button" sx={{ pr: 7 }}>
          Créer un quiz
        </Typography>
      </PrimaryButton>
      <Box sx={{ mt: 5 }}>{renderQuizContent()}</Box>
    </Box>
  );
};
export default MyQuizzes;
