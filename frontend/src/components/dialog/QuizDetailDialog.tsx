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
import {
  earthIcon,
  firstBadge,
  secondBadge,
  thirdBadge
} from '../../assets/_export';
import GeoGamesDialog from './GeoGamesDialog';
import PrimaryButton from '../button/PrimaryButton';
import { IQuizDetail } from '../../types/quiz';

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

const BoxTopThreeLine = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  paddingBlock: 10
}));

const BoxTop10Line = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center'
}));

const UserTopTen = styled(Typography)(() => ({
  marginLeft: '1rem',
  width: '2rem',
  textAlign: 'center',
  fontWeight: 'bold'
}));

const ScoreTopTen = styled(Typography)(() => ({
  fontWeight: 'bold',
  marginLeft: 'auto'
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
interface QuizDetailDialogProps extends DialogProps {
  onClose: () => void;
  quizDetail: IQuizDetail | null;
}

const QuizDetailDialog: React.FC<QuizDetailDialogProps> = ({
  onClose,
  quizDetail,
  ...dialogProps
}) => {
  const theme = useTheme();

  return (
    <GeoGamesDialog
      actions={
        <PrimaryButton size="large" fullWidth onClick={() => null}>
          <Typography variant="button">Démarrer le quiz</Typography>
        </PrimaryButton>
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
      <Box display="flex" pb={2}>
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
            <Typography variant="body2" mt={2}>
              Quiz <b>{quizDetail?.quizType}</b> -{' '}
              <b>{quizDetail?.totalQuestions}</b> questions
            </Typography>
            <Typography variant="body2">
              Tag : <b>{quizDetail?.quizTag}</b>
            </Typography>
            <Typography variant="body2">
              Joué <b>{quizDetail?.quizGlobalRankInformations.totalPlays} </b>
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
      </Box>

      <Divider />

      <Box pt={2}>
        <Typography variant="h1" mb={2}>
          Classement
        </Typography>
        <Box display="flex">
          <Box flex={1}>
            <BoxTopThreeLine>
              <BadgeIcon src={firstBadge} alt="first_badge_icon" />
              {quizDetail ? (
                <>
                  <Typography variant="body1">
                    <b>
                      {
                        quizDetail?.quizGlobalRankInformations?.top10[0]
                          ?.username
                      }
                    </b>
                  </Typography>
                  <ScoreTopThree variant="body1">
                    <b>
                      {
                        quizDetail?.quizGlobalRankInformations?.top10[0]
                          .bestScore
                      }
                    </b>
                  </ScoreTopThree>
                </>
              ) : (
                <SkeletonTopThree />
              )}
            </BoxTopThreeLine>

            <BoxTopThreeLine>
              <BadgeIcon src={secondBadge} alt="second_badge_icon" />
              {quizDetail ? (
                <>
                  <Typography variant="body2">
                    {quizDetail?.quizGlobalRankInformations?.top10[1]?.username}
                  </Typography>
                  <ScoreTopThree variant="body2">
                    {
                      quizDetail?.quizGlobalRankInformations?.top10[1]
                        ?.bestScore
                    }
                  </ScoreTopThree>
                </>
              ) : (
                <SkeletonTopThree />
              )}
            </BoxTopThreeLine>
            <BoxTopThreeLine>
              <BadgeIcon src={thirdBadge} alt="third_badge_icon" />
              {quizDetail ? (
                <>
                  <Typography variant="body2">
                    {quizDetail?.quizGlobalRankInformations?.top10[2]?.username}
                  </Typography>
                  <ScoreTopThree variant="body2">
                    {
                      quizDetail?.quizGlobalRankInformations?.top10[2]
                        ?.bestScore
                    }
                  </ScoreTopThree>
                </>
              ) : (
                <SkeletonTopThree />
              )}
            </BoxTopThreeLine>
          </Box>
          <Divider flexItem orientation="vertical" />
          <Box flex={1}>
            {quizDetail ? (
              quizDetail?.quizGlobalRankInformations?.top10
                .slice(3)
                .map((player, index) => (
                  <BoxTop10Line key={player.playerId}>
                    <UserTopTen variant="body2">#{index + 4}</UserTopTen>
                    <Typography variant="body2" flex={1} marginLeft="2rem">
                      {player.username}
                    </Typography>
                    <ScoreTopTen variant="body2">
                      {player.bestScore}
                    </ScoreTopTen>
                  </BoxTop10Line>
                ))
            ) : (
              <>
                <SkeletonTopTen />
                <SkeletonTopTen />
                <SkeletonTopTen />
                <SkeletonTopTen />
                <SkeletonTopTen />
                <SkeletonTopTen />
                <SkeletonTopTen />
              </>
            )}
          </Box>
        </Box>
      </Box>
    </GeoGamesDialog>
  );
};

export default QuizDetailDialog;
