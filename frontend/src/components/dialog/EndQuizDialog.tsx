import React from 'react';
import {
  Box,
  CircularProgress,
  DialogProps,
  Typography,
  useTheme
} from '@mui/material';
import GeoGamesDialog from './GeoGamesDialog';
import PrimaryButton from '../button/PrimaryButton';
import SecondaryButton from '../button/SecondaryButton';
import RankPercentageLabel from '../label/RankPercentageLabel';

interface QuizInfo {
  quizTitle: string;
  finalScore: number;
  bestScore: number;
  correctAnswers: number;
  totalQuestions: number;
  newRank: number;
  totalPlayers: number;
}

interface EndQuizDialogProps extends DialogProps {
  onClose: () => void;
  onEndQuiz: () => void;
  onPlayAgain: () => void;
  quizInfo: QuizInfo;
  isLoading: boolean;
}

const EndQuizDialog: React.FC<EndQuizDialogProps> = ({
  onClose,
  onPlayAgain,
  onEndQuiz,
  quizInfo,
  isLoading,
  ...dialogProps
}) => {
  const theme = useTheme();

  return (
    <GeoGamesDialog
      open={dialogProps.open}
      onClose={onClose}
      title="Résultats de fin du quiz"
      PaperProps={{
        sx: {
          width: 600,
          minHeight: 400,
          [theme.breakpoints.down('sm')]: {
            width: '95%',
            minHeight: '150px',
            margin: 0,
            padding: 0
          }
        }
      }}
      actions={
        <Box width="100%" display="flex" flexDirection="column" gap={1}>
          <PrimaryButton size="large" fullWidth onClick={onEndQuiz}>
            <Typography variant="button">Quitter le quiz</Typography>
          </PrimaryButton>
          <SecondaryButton
            size="large"
            fullWidth
            onClick={onPlayAgain}
            sx={{ borderRadius: 30, boxShadow: 'none' }}
            variant="outlined"
          >
            <Typography variant="button">Rejouer le quiz</Typography>
          </SecondaryButton>
        </Box>
      }
    >
      {isLoading ? (
        <Box display="flex" justifyContent="center" mt={8}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Typography variant="h2">
            Vous avez terminé le quiz &quot;{quizInfo.quizTitle}&quot;
          </Typography>
          <Typography variant="h3" marginBlock={2}>
            Voici le résumé de votre performance :
          </Typography>
          <Typography variant="h1" mt={2}>
            {quizInfo.finalScore} pts{' '}
            {quizInfo.finalScore > quizInfo.bestScore &&
              '(nouveau record personnel)'}
          </Typography>
          <Typography variant="body1" color="success" fontWeight="bold" mb={2}>
            {quizInfo.correctAnswers}/{quizInfo.totalQuestions} réponses
            correctes
          </Typography>
          <Typography variant="body1">
            - <b>{quizInfo.bestScore} pts</b> : Mon{' '}
            {quizInfo.finalScore > quizInfo.bestScore && 'précédent'} record
            personnel
          </Typography>
          <Typography variant="body1">
            - Vous êtes{' '}
            <b>
              {quizInfo.newRank}
              {quizInfo.newRank === 1 ? 'er' : 'ème'}
            </b>{' '}
            sur <b>{quizInfo.totalPlayers}</b> joueurs
          </Typography>
          <Typography variant="body1">
            -{' '}
            <RankPercentageLabel
              percentage={(quizInfo.newRank / quizInfo.totalPlayers) * 100}
            />
          </Typography>
        </>
      )}
    </GeoGamesDialog>
  );
};

export default EndQuizDialog;
