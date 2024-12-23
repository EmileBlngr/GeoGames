import React from 'react';
import {
  Box,
  DialogProps,
  Divider,
  styled,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { earthIcon } from '../../assets/_export';
import GeoGamesDialog from './GeoGamesDialog';
import PrimaryButton from '../button/PrimaryButton';
import { IQuizDetail } from '../../types/quiz';

const QuizIcon = styled('img')(() => ({
  height: '75%',
  width: '75%',
  objectFit: 'contain'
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
      <Box display="flex">
        <Box>
          <BoxIcon>
            <QuizIcon
              src={quizDetail?.image ? quizDetail.image : earthIcon}
              alt="quiz_icon"
            />
          </BoxIcon>
        </Box>
        <Box pl={3}>
          <Typography variant="h1">{quizDetail?.title}</Typography>
          <Typography variant="h3">par {quizDetail?.author}</Typography>
          <Typography mt={2}>
            Quiz <b>{quizDetail?.quizType}</b> -{' '}
            <b>{quizDetail?.totalQuestions}</b> questions
          </Typography>
          <Typography>
            Tag : <b>{quizDetail?.quizTag}</b>
          </Typography>
          <Typography>
            Joué <b>{quizDetail?.quizGlobalRankInformations.totalPlays} </b>
            fois - Score moyen :{' '}
            <b>{quizDetail?.quizGlobalRankInformations.averageScore}</b>
          </Typography>
        </Box>
      </Box>

      <Divider />
      <Box bgcolor="blue">Classement</Box>
    </GeoGamesDialog>
  );
};

export default QuizDetailDialog;
