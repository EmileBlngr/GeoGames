import React from 'react';
import { styled } from '@mui/material';
import { white } from '../../theme';
import { getRankColor } from '../../utils/rank';

const RankPercentageLabel = ({ percentage }: { percentage: number }) => {
  const RankPercentage = styled('span')(() => ({
    color: getRankColor(percentage),
    fontWeight: 'bold',
    backgroundColor: white,
    borderRadius: 5,
    padding: 1
  }));

  return (
    <>
      Top <RankPercentage>{percentage.toFixed(1)}%</RankPercentage> des joueurs
    </>
  );
};

export default RankPercentageLabel;
