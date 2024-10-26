import React from 'react';
import { styled, Theme, Typography } from '@mui/material';
import { white } from '../../theme';
import { getRankColor } from '../../utils/rank';

const LabelRank = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '0.8rem'
}));

const RankPercentageLabel = ({ percentage }: { percentage: number }) => {
  const RankPercentage = styled('span')(() => ({
    color: getRankColor(percentage),
    fontWeight: 'bold',
    backgroundColor: white,
    borderRadius: 5,
    padding: 1
  }));

  return (
    <LabelRank variant="h3">
      Top <RankPercentage>{percentage}%</RankPercentage> des joueurs
    </LabelRank>
  );
};

export default RankPercentageLabel;
