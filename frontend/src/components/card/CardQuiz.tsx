import React from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  styled,
  Theme,
  Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SecondaryButton from '../button/SecondaryButton';
import { earthIcon } from '../../assets/_export';
import { IQuizAbstract } from '../../types/quiz';
import { white } from '../../theme';
import { getRankColor } from '../../utils/rank';
import TagChip from '../label/TagChip';

interface ICardQuizProps {
  quiz: IQuizAbstract;
}

const QuizTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '1rem',
  paddingTop: 10
}));

const CardSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '0.8rem'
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
  height: 325
}));

const QuizIcon = styled('img')(() => ({
  width: '100%',
  height: '95%',
  objectFit: 'contain'
}));

const BoxIcon = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  maxHeight: 100,
  width: '100%',
  borderRadius: 20,
  backgroundColor: theme.palette.background.default,
  boxShadow: theme.shadows[1]
}));

const BoxDetail = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center'
}));

const CardQuizActions = styled(CardActions)(() => ({
  display: 'flex',
  justifyContent: 'flex-end',
  padding: 0
}));

const RankPercentageDisplay = ({ percentage }: { percentage: number }) => {
  const RankPercentage = styled('span')(() => ({
    color: getRankColor(percentage),
    fontWeight: 'bold',
    backgroundColor: white,
    borderRadius: 5,
    padding: 1
  }));

  return (
    <CardSubtitle variant="h3">
      Top <RankPercentage>{percentage}%</RankPercentage> des joueurs
    </CardSubtitle>
  );
};

const CardQuiz = ({ quiz }: ICardQuizProps) => {
  const navigate = useNavigate();
  const handleCDMclick = () => {
    navigate('/conquete-du-monde');
  };

  const showRankSection = () => {
    return !!quiz.playerRank && !!quiz.playersAmount;
  };

  const rankPercentage = () => {
    if (quiz.playerRank && quiz.playersAmount) {
      const percentage = (quiz.playerRank * 100) / quiz.playersAmount;
      if (percentage < 5) return Number(percentage.toFixed(1));
      return Number(percentage.toFixed(0));
    }
    return 100;
  };

  const card = (
    <CardQuizContent>
      <BoxIcon>
        <QuizIcon src={quiz.image ? quiz.image : earthIcon} alt="quiz_icon" />
      </BoxIcon>
      <BoxDetail>
        <QuizTitle variant="h3">{quiz.title}</QuizTitle>
        <CardSubtitle variant="h3">Par {quiz.author}</CardSubtitle>
      </BoxDetail>
      <BoxDetail>
        <CardSubtitle variant="h3">Quiz {quiz.quizType}</CardSubtitle>
        <TagChip tag={quiz.quizTag} />
      </BoxDetail>
      {showRankSection() && (
        <BoxDetail>
          <CardSubtitle variant="h3">
            Classement : #{quiz.playerRank}/{quiz.playersAmount}
          </CardSubtitle>
          <CardSubtitle variant="h3">
            <RankPercentageDisplay percentage={rankPercentage()} />
          </CardSubtitle>
        </BoxDetail>
      )}

      <CardQuizActions>
        <SecondaryButton
          onClick={handleCDMclick}
          size="small"
          padding="5px 30px"
        >
          Rejouer
        </SecondaryButton>
      </CardQuizActions>
    </CardQuizContent>
  );

  return (
    <Box>
      <QuizCard>{card}</QuizCard>
    </Box>
  );
};
export default CardQuiz;
