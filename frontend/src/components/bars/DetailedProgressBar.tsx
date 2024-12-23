import React from 'react';
import {
  Box,
  LinearProgress,
  linearProgressClasses,
  styled,
  Theme,
  Typography
} from '@mui/material';

interface ProgressBarProps {
  progressValue: number;
}

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  flex: 6,
  height: 12,
  borderRadius: 2,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200]
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 2,
    backgroundImage: theme.palette.button.gradient
  }
}));

const PercentageText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  paddingLeft: 5,
  color: theme.palette.text.secondary,
  fontSize: '0.9rem'
}));

const DetailedProgressBar = ({ progressValue }: ProgressBarProps) => {
  console.log(progressValue);
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
      }}
    >
      <BorderLinearProgress variant="determinate" value={progressValue} />
      <PercentageText>
        {!Number.isNaN(progressValue) ? progressValue : 0}%
      </PercentageText>
    </Box>
  );
};

export default DetailedProgressBar;
