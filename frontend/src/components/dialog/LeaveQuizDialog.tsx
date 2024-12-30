import React from 'react';
import { Box, DialogProps, Typography, useTheme } from '@mui/material';
import GeoGamesDialog from './GeoGamesDialog';
import PrimaryButton from '../button/PrimaryButton';
import SecondaryButton from '../button/SecondaryButton';

interface LeaveQuizDialogProps extends DialogProps {
  onClose: () => void;
  onLeaveQuiz: () => void;
}
const LeaveQuizDialog: React.FC<LeaveQuizDialogProps> = ({
  onClose,
  onLeaveQuiz,
  ...dialogProps
}) => {
  const theme = useTheme();

  return (
    <GeoGamesDialog
      open={dialogProps.open}
      onClose={onClose}
      title="Avertissement"
      PaperProps={{
        sx: {
          width: '400px',
          minHeight: '150px',
          [theme.breakpoints.down('sm')]: {
            width: '95%',
            minHeight: '150px',
            margin: 0,
            padding: 0
          }
        }
      }}
      actions={
        <Box width="100%" display="flex" flexDirection="row" gap={1}>
          <PrimaryButton size="large" fullWidth onClick={onClose}>
            <Typography variant="button">Revenir au quiz</Typography>
          </PrimaryButton>
          <SecondaryButton
            size="large"
            fullWidth
            onClick={onLeaveQuiz}
            sx={{ borderRadius: 30, boxShadow: 'none' }}
            variant="outlined"
          >
            <Typography variant="button">Quitter le quiz</Typography>
          </SecondaryButton>
        </Box>
      }
    >
      <Typography variant="body1">
        Voulez-vous vraiment quitter le quiz ?
      </Typography>
      <Typography variant="body1">
        Vous allez perdre toute votre progression.
      </Typography>
    </GeoGamesDialog>
  );
};

export default LeaveQuizDialog;
