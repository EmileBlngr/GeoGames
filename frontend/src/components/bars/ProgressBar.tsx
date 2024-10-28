import React from 'react';
import {
  Box,
  LinearProgress,
  linearProgressClasses,
  styled
} from '@mui/material';

interface ProgressBarProps {
  progressValue: number;
}

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200]
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: theme.palette.success.main
  }
}));

const ProgressBar = ({ progressValue }: ProgressBarProps) => {
  return (
    <Box sx={{ width: '100%' }}>
      <BorderLinearProgress variant="determinate" value={progressValue} />
    </Box>
  );
};

export default ProgressBar;
