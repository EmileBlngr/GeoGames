import React, { useEffect } from 'react';
import {
  Box,
  IconButton,
  LinearProgress,
  styled,
  Typography
} from '@mui/material';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import SearchIcon from '@mui/icons-material/Search';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import QuizList from '../components/QuizList';
import { QuizLabelActionEnum } from '../types/quiz';
import { fetchMyQuizzes, selectQuizzes } from '../store/slices/quizSlice';
import { AppDispatch } from '../store/store';
import CardQuizAction from '../components/card/CardQuizAction';
import PrimaryButton from '../components/button/PrimaryButton';
import ControlledTextField from '../components/forms/ControlledTextField';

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

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  backgroundImage: theme.palette.button.gradient,
  color: theme.palette.primary.contrastText,
  borderRadius: 5,
  flex: 1,
  '&:hover': {
    backgroundColor: theme.palette.primary.dark
  },
  padding: theme.spacing(1.5)
}));

const MyQuizzes = () => {
  const dispatch: AppDispatch = useDispatch();
  const idUser = '19a8c642-3156-4c4e-a244-5384e4a6df69';
  const { myQuizzes, loadingMyQuizzes } = useSelector(selectQuizzes);
  const { control, watch } = useForm();
  const searchValue = watch('my-quizzes-search');
  console.log('Valeur actuelle : ', searchValue);

  useEffect(() => {
    dispatch(fetchMyQuizzes({ idUser, limit: 6 }));
  }, [dispatch]);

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
        <StyledIconButton color="primary" aria-label="search-quiz">
          <SearchIcon />
        </StyledIconButton>
      </SearchBox>

      <PrimaryButton size="large" fullWidth>
        <AddOutlinedIcon fontSize="large" sx={{ mr: 2 }} />
        <Typography variant="button" sx={{ pr: 7 }}>
          Créer un quiz
        </Typography>
      </PrimaryButton>
      <Box sx={{ mt: 5 }}>
        {!myQuizzes || loadingMyQuizzes ? (
          <LinearProgress />
        ) : (
          <QuizList
            limit={6}
            quizs={myQuizzes}
            actionName={QuizLabelActionEnum.ShowDetail}
            additionalCards={[
              <CardQuizAction actionName="CreateQuiz" key="CreateQuiz" />
            ]}
          />
        )}
      </Box>
    </Box>
  );
};
export default MyQuizzes;
