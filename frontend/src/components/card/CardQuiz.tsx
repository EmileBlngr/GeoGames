import React from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Skeleton,
  styled,
  Theme,
  Tooltip,
  tooltipClasses,
  TooltipProps,
  Typography
} from '@mui/material';
import SecondaryButton from '../button/SecondaryButton';
import { earthIcon, emptyBadge, filledBadge } from '../../assets/_export';
import { IQuizSummary, QuizLabelActionEnum } from '../../types/quiz';
import TagChip from '../label/TagChip';
import QuizTypeChip from '../label/QuizTypeChip';
import RankPercentageLabel from '../label/RankPercentageLabel';
import { IQuizWorldConquestSummary } from '../../types/worldConquest';

interface ICardQuizProps {
  quiz: IQuizSummary | undefined;
  quizWorldConquest: IQuizWorldConquestSummary | undefined;
  actionName: QuizLabelActionEnum;
  // eslint-disable-next-line no-unused-vars
  handleQuizAction: (idQuiz: string) => void;
}

//#region Styled components
const QuizTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '1rem',
  paddingTop: 10,
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2,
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

const CardQuizContent = styled(CardContent, {
  shouldForwardProp: prop => prop !== 'isWorldConquestQuizFinished'
})<{ isWorldConquestQuizFinished: boolean }>(
  ({ theme, isWorldConquestQuizFinished }) => ({
    backgroundImage: !isWorldConquestQuizFinished
      ? theme.palette.card.gradient
      : 'none',
    backgroundColor: isWorldConquestQuizFinished
      ? theme.palette.success.main
      : 'transparent',
    opacity: 0.9,
    width: '100%',
    height: '100%',
    padding: 10,
    display: 'flex',
    flexDirection: 'column'
  })
);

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

const BadgeIcon = styled('img')(() => ({
  objectFit: 'contain',
  maxHeight: 40
}));

const BoxSmallIcon = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'left'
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

const CardQuiz = ({
  quiz,
  actionName,
  handleQuizAction,
  quizWorldConquest
}: ICardQuizProps) => {
  const showRankSection = () => {
    return !!quiz?.playerRank && !!quiz.playersAmount;
  };

  const rankPercentage = () => {
    if (quiz?.playerRank && quiz.playersAmount) {
      const percentage = (quiz.playerRank * 100) / quiz.playersAmount;
      if (percentage < 5) return Number(percentage.toFixed(1));
      return Number(percentage.toFixed(0));
    }
    return 100;
  };

  const quizType = quiz?.quizType || quizWorldConquest?.quizType;
  const quizTag = quiz?.quizTag || quizWorldConquest?.quizTag;
  const idQuiz = quiz?.idQuiz || quizWorldConquest?.idQuiz;

  const card = (
    <CardQuizContent
      isWorldConquestQuizFinished={
        !!quizWorldConquest &&
        (quizWorldConquest.playerBestScore || 0) > quizWorldConquest.targetScore
      }
    >
      <BoxIcon>
        <QuizIcon
          src={
            quiz?.image
              ? quiz.image
              : quizWorldConquest?.image
                ? quizWorldConquest?.image
                : earthIcon
          }
          alt="quiz_icon"
        />
      </BoxIcon>
      <BoxDetail>
        <LightTooltip
          disableFocusListener
          disableTouchListener
          title={quiz?.title || quizWorldConquest?.title}
        >
          <QuizTitle variant="h3">
            {quiz?.title || quizWorldConquest?.title}
          </QuizTitle>
        </LightTooltip>
        {!!quiz && <CardSubtitle variant="h3">Par {quiz.author}</CardSubtitle>}
      </BoxDetail>
      <ChipsBox>
        {!!quizType && <QuizTypeChip quizType={quizType} />}
        {!!quizTag && <TagChip tag={quizTag} />}
      </ChipsBox>
      <BoxDetail>
        {showRankSection() && (
          <>
            <CardSubtitle variant="h3" sx={{ paddingBottom: 1 }}>
              Classement : #{quiz?.playerRank}/{quiz?.playersAmount}
            </CardSubtitle>
            <CardSubtitle variant="h3" sx={{ fontSize: '0.8rem' }}>
              <RankPercentageLabel percentage={rankPercentage()} />
            </CardSubtitle>
          </>
        )}
        {!!quizWorldConquest && (
          <>
            <CardSubtitle variant="h3" sx={{ paddingBottom: 1 }}>
              Meilleur score :
              <b>
                {' '}
                {quizWorldConquest.playerBestScore
                  ? quizWorldConquest.playerBestScore
                  : 0}
              </b>
            </CardSubtitle>
            <CardSubtitle variant="h3" sx={{ paddingBottom: 1 }}>
              Score à atteindre : <b>{quizWorldConquest.targetScore}</b>
            </CardSubtitle>
          </>
        )}
      </BoxDetail>

      <CardQuizActions>
        {!!quizWorldConquest && (
          <BoxSmallIcon>
            <BadgeIcon
              src={
                (quizWorldConquest.playerBestScore || 0) >
                quizWorldConquest.targetScore
                  ? filledBadge
                  : emptyBadge
              }
              alt="badge_icon"
            />
          </BoxSmallIcon>
        )}
        {idQuiz ? (
          <SecondaryButton
            onClick={() => {
              handleQuizAction(idQuiz);
            }}
            size="small"
          >
            {actionName}
          </SecondaryButton>
        ) : (
          <Skeleton sx={{ width: '80%', height: '2.5rem', marginBottom: 0 }} />
        )}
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
