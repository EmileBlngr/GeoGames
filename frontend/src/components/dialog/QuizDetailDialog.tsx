import React from 'react';
import {
  Box,
  DialogProps,
  Divider,
  Skeleton,
  styled,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  earthIcon,
  firstBadge,
  secondBadge,
  thirdBadge
} from '../../assets/_export';
import GeoGamesDialog from './GeoGamesDialog';
import PrimaryButton from '../button/PrimaryButton';
import { IQuizDetail } from '../../types/quiz';
import TagChip from '../label/TagChip';
import QuizTypeChip from '../label/QuizTypeChip';

//#region styled
const QuizIcon = styled('img')(() => ({
  height: '100%',
  width: '95%',
  borderRadius: 13,
  objectFit: 'contain'
}));

const BadgeIcon = styled('img')(() => ({
  objectFit: 'contain',
  maxHeight: 30,
  paddingRight: 10
}));

const BoxIcon = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 5,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 200,
  height: 120,
  maxWidth: 200,
  maxHeight: 200,
  borderRadius: 20,
  backgroundColor: theme.palette.background.default,
  boxShadow: theme.shadows[1]
}));

const BoxContainerTop = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: 'flex',
  paddingBottom: 20,
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10
  }
}));

const BoxContainerTop10 = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: 'flex',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column'
  }
}));

const BoxTopThreeLine = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: 'flex',
  alignItems: 'center',
  paddingBlock: 10,
  [theme.breakpoints.down('sm')]: {
    paddingBlock: 7
  }
}));

const BoxTop10Line = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center'
}));

const RankTopTen = styled(Typography)(({ theme }: { theme: Theme }) => ({
  marginLeft: '1rem',
  width: '2rem',
  textAlign: 'center',
  fontWeight: 'bold',
  [theme.breakpoints.down('sm')]: {
    marginLeft: '0rem'
  }
}));

const UserTopTen = styled(Typography)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  marginLeft: '2rem',
  [theme.breakpoints.down('sm')]: {
    marginLeft: '0.7rem'
  }
}));

const ScoreTopTen = styled(Typography)(({ theme }: { theme: Theme }) => ({
  fontWeight: 'bold',
  marginLeft: 'auto',
  [theme.breakpoints.down('sm')]: {
    marginRight: '0.8rem'
  }
}));

const ScoreTopThree = styled(Typography)(() => ({
  marginLeft: 'auto',
  paddingRight: 15,
  fontWeight: 'bold'
}));

//Skeletons
const SkeletonTopThree = styled(Skeleton)(() => ({
  width: '80%',
  height: '1.3rem'
}));

const SkeletonTopTen = styled(Skeleton)(() => ({
  width: '90%',
  height: '1.2rem',
  marginLeft: '1rem',
  marginBlock: 3
}));
//#endregion

//#region QuizRanking
const QuizRanking: React.FC<{ quizDetail: IQuizDetail | null }> = ({
  quizDetail
}) => {
  return (
    <Box pt={2}>
      <Box mb={1}>
        <Typography variant="h1">Classement</Typography>
        {quizDetail?.playerBestScore && (
          <>
            <Typography variant="body2">
              Mon classement : #<b>{quizDetail?.playerRank}</b>/
              {quizDetail?.playersAmount}
            </Typography>
            <Typography variant="body2">
              Mon meilleur score : <b>{quizDetail?.playerBestScore}</b> points
            </Typography>
          </>
        )}
      </Box>

      <BoxContainerTop10>
        {/* Top 3 */}
        <Box flex={1}>
          {[firstBadge, secondBadge, thirdBadge].map((badge, index) => (
            <BoxTopThreeLine key={Math.random()}>
              <BadgeIcon src={badge} alt={`badge_${index + 1}_icon`} />
              {quizDetail ? (
                <>
                  <Typography variant="body2">
                    {
                      quizDetail?.quizGlobalRankInformations?.top10[index]
                        ?.username
                    }
                  </Typography>
                  <ScoreTopThree variant="body2">
                    {
                      quizDetail?.quizGlobalRankInformations?.top10[index]
                        ?.bestScore
                    }
                  </ScoreTopThree>
                </>
              ) : (
                <SkeletonTopThree />
              )}
            </BoxTopThreeLine>
          ))}
        </Box>
        <Divider flexItem orientation="vertical" />
        {/* Top 4 to 10 */}
        <Box flex={1}>
          {quizDetail
            ? quizDetail.quizGlobalRankInformations.top10
                .slice(3)
                .map((player, index) => (
                  <BoxTop10Line key={player.playerId}>
                    <RankTopTen variant="body2">#{index + 4}</RankTopTen>
                    <UserTopTen variant="body2">{player.username}</UserTopTen>
                    <ScoreTopTen variant="body2">
                      {player.bestScore}
                    </ScoreTopTen>
                  </BoxTop10Line>
                ))
            : Array.from({ length: 7 }).map(() => (
                <SkeletonTopTen key={Math.random()} />
              ))}
        </Box>
      </BoxContainerTop10>
    </Box>
  );
};
//#endregion

interface QuizDetailDialogProps extends DialogProps {
  onClose: () => void;
  quizDetail: IQuizDetail | null;
}
//#region QuizDetailDialog
const QuizDetailDialog: React.FC<QuizDetailDialogProps> = ({
  onClose,
  quizDetail,
  ...dialogProps
}) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const idPlayer = 'cddfa0b1-28e3-4bbe-8000-a799468c2712';
  const quizType = quizDetail?.quizType;
  const quizTag = quizDetail?.quizTag;

  const handleStartQuizClick = (navigation?: string) => {
    if (!navigation) return;
    navigate(`/deroulement-quiz/${navigation}`);
  };

  return (
    <GeoGamesDialog
      actions={
        <Box width="100%" display="flex" flexDirection="column" gap={1}>
          {idPlayer === quizDetail?.idAuthor && (
            <PrimaryButton
              size="large"
              fullWidth
              onClick={() => null}
              disabled={!quizDetail}
            >
              <Typography variant="button">Modifier le quiz</Typography>
            </PrimaryButton>
          )}
          <PrimaryButton
            size="large"
            fullWidth
            onClick={() => handleStartQuizClick(quizDetail?.idQuiz)}
            disabled={!quizDetail}
          >
            <Typography variant="button">Démarrer le quiz</Typography>
          </PrimaryButton>
        </Box>
      }
      onClose={onClose}
      open={dialogProps.open}
      title="Détail du quiz"
      PaperProps={{
        sx: {
          width: '700px',
          minHeight: '500px',
          [theme.breakpoints.down('sm')]: {
            width: '95%',
            minHeight: '300px',
            margin: 0,
            padding: 0
          }
        }
      }}
    >
      <BoxContainerTop>
        <Box>
          <BoxIcon>
            <QuizIcon
              src={quizDetail?.image ? quizDetail.image : earthIcon}
              alt="quiz_icon"
            />
          </BoxIcon>
        </Box>
        {quizDetail ? (
          <Box pl={3}>
            <Typography variant="h1">{quizDetail?.title}</Typography>
            <Typography variant="h3">par {quizDetail?.author}</Typography>
            <Box display="flex" alignItems="center">
              <Typography variant="body2" component="span" mr="4px">
                Type de quiz :
              </Typography>
              {!!quizType && <QuizTypeChip quizType={quizType} />}
            </Box>
            <Box display="flex" alignItems="center">
              <Typography variant="body2" component="span" mr="4px">
                Tag :
              </Typography>
              {!!quizTag && <TagChip tag={quizTag} />}
            </Box>
            <Typography variant="body2">
              <b>{quizDetail?.totalQuestions}</b> questions - Joué{' '}
              <b>{quizDetail?.quizGlobalRankInformations.totalPlays} </b>
              fois - Score moyen :{' '}
              <b>{quizDetail?.quizGlobalRankInformations.averageScore}</b>
            </Typography>
          </Box>
        ) : (
          <Box pl={3} width="100%">
            <Skeleton sx={{ width: '50%', height: '2rem' }} />
            <Skeleton
              sx={{ width: '30%', height: '1.5rem', marginBottom: 2 }}
            />
            <Skeleton sx={{ width: '50%', height: '1.2rem' }} />
            <Skeleton sx={{ width: '60%', height: '1.2rem' }} />
            <Skeleton sx={{ width: '30%', height: '1.2rem' }} />
          </Box>
        )}
      </BoxContainerTop>

      <Divider />

      <QuizRanking quizDetail={quizDetail} />
    </GeoGamesDialog>
  );
};
//#endregion

export default QuizDetailDialog;
