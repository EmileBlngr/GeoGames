import React from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  styled,
  Theme,
  Tooltip,
  tooltipClasses,
  TooltipProps,
  Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SecondaryButton from '../button/SecondaryButton';
import { earthIcon } from '../../assets/_export';
import { IQuizAbstract, QuizLabelActionEnum } from '../../types/quiz';
import TagChip from '../label/TagChip';
import QuizTypeChip from '../label/QuizTypeChip';
import RankPercentageLabel from '../label/RankPercentageLabel';

interface ICardQuizProps {
  quiz: IQuizAbstract;
  actionName: QuizLabelActionEnum;
}

//#region Styled components
const QuizTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '1rem',
  paddingTop: 10,
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2, // Limite à 2 lignes
  lineClamp: 2
}));

const CardSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '0.8rem',
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 1,
  lineClamp: 1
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
  [theme.breakpoints.down('xs')]: {
    width: 300,
    height: 300
  }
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
  flex: 2,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center'
}));

const ChipsBox = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'flex-start'
}));

const CardQuizActions = styled(CardActions)(() => ({
  display: 'flex',
  justifyContent: 'flex-end',
  padding: 0
}));

const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: 'rgba(0, 0, 0, 0.87)',
    boxShadow: theme.shadows[1],
    fontSize: 11
  }
}));
//#endregion

const CardQuiz = ({ quiz, actionName }: ICardQuizProps) => {
  const navigate = useNavigate();
  const handleQuizAction = () => {
    switch (actionName) {
      case QuizLabelActionEnum.Play:
        break;
      case QuizLabelActionEnum.PlayAgain:
        break;
      case QuizLabelActionEnum.ShowDetail:
        break;
      default:
        break;
    }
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
        <LightTooltip
          disableFocusListener
          disableTouchListener
          title={quiz.title}
        >
          <QuizTitle variant="h3">{quiz.title}</QuizTitle>
        </LightTooltip>
        <CardSubtitle variant="h3">Par {quiz.author}</CardSubtitle>
      </BoxDetail>
      <ChipsBox>
        <QuizTypeChip quizType={quiz.quizType} />
        <TagChip tag={quiz.quizTag} />
      </ChipsBox>
      <BoxDetail>
        {showRankSection() && (
          <>
            <CardSubtitle variant="h3" sx={{ paddingBottom: 1 }}>
              Classement : #{quiz.playerRank}/{quiz.playersAmount}
            </CardSubtitle>
            <CardSubtitle variant="h3">
              <RankPercentageLabel percentage={rankPercentage()} />
            </CardSubtitle>
          </>
        )}
      </BoxDetail>

      <CardQuizActions>
        <SecondaryButton
          onClick={handleQuizAction}
          size="small"
          padding="5px 30px"
        >
          {actionName}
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
