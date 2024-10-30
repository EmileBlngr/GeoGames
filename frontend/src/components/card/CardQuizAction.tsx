import React from 'react';
import {
  Box,
  ButtonBase,
  Card,
  CardContent,
  styled,
  Theme,
  Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';

interface ICardActionProps {
  actionName: 'GoToMyQuizzes' | 'CreateQuiz';
}

//#region Styled components
const CardTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  color: theme.palette.text.secondary,
  paddingTop: 10,
  textAlign: 'center'
}));

const CardQuizContent = styled(CardContent)(({ theme }: { theme: Theme }) => ({
  backgroundImage: theme.palette.card.gradient,
  opacity: 0.9,
  width: '100%',
  height: '100%',
  padding: 10,
  display: 'flex',
  flexDirection: 'column'
}));

const QuizCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  boxShadow: theme.shadows[3],
  width: 225,
  height: 325,
  '&:hover': {
    backgroundImage: theme.palette.button.gradient
  },
  [theme.breakpoints.down('xs')]: {
    width: 300,
    height: 200
  }
}));

const BoxIcon = styled(Box)(() => ({
  flex: 4,
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'center'
}));

const BoxTitle = styled(Box)(() => ({
  flex: 3,
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center'
}));
//#endregion

const CardQuizAction = ({ actionName }: ICardActionProps) => {
  const navigate = useNavigate();
  const handleCardAction = () => {
    switch (actionName) {
      case 'GoToMyQuizzes':
        navigate('/mes-quiz');
        break;
      case 'CreateQuiz':
        navigate('/creation-quiz');
        break;
      default:
        break;
    }
  };

  const labelAction = () => {
    switch (actionName) {
      case 'GoToMyQuizzes':
        return 'Voir tous mes quiz';
      case 'CreateQuiz':
        return 'Créer un quiz';
      default:
        return 'Tous mes quiz';
    }
  };

  const card = (
    <CardQuizContent>
      <BoxIcon>
        {actionName === 'GoToMyQuizzes' && (
          <VisibilityIcon color="secondary" sx={{ fontSize: '5rem' }} />
        )}
        {actionName === 'CreateQuiz' && (
          <AddIcon color="secondary" sx={{ fontSize: '5rem' }} />
        )}
      </BoxIcon>
      <BoxTitle>
        <CardTitle variant="h1">{labelAction()}</CardTitle>
      </BoxTitle>
    </CardQuizContent>
  );

  return (
    <Box>
      <QuizCard>
        <ButtonBase
          onClick={handleCardAction}
          sx={{ width: '100%', height: '100%' }}
        >
          {card}
        </ButtonBase>
      </QuizCard>
    </Box>
  );
};
export default CardQuizAction;
