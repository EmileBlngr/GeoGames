import React from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  styled,
  Theme,
  Typography
} from '@mui/material';
import SecondaryButton from '../button/SecondaryButton';

const CDMTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 2
}));

const CDMCardContent = styled(CardContent)(({ theme }: { theme: Theme }) => ({
  backgroundImage: theme.palette.card.gradient,
  wminWidth: 275,
  height: 200,
  padding: 30
}));

const CardCDM = () => {
  const card = (
    <CDMCardContent>
      <CDMTitle variant="h1">Conquête du monde !</CDMTitle>
      <CardActions>
        <SecondaryButton size="large">C&apos;est parti !</SecondaryButton>
      </CardActions>
    </CDMCardContent>
  );

  return (
    <Box>
      <Card variant="outlined">{card}</Card>
    </Box>
  );
};
export default CardCDM;
