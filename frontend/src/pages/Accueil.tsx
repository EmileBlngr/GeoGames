import React from 'react';
import { Typography } from '@mui/material';
import CardCDM from '../components/card/CardCDM';

const Accueil = () => {
  return (
    <div>
      <Typography variant="h1">Campagne solo</Typography>
      <CardCDM />
      <Typography variant="h1">Récemment joués</Typography>
      <Typography variant="h1">Les quiz populaires</Typography>
      <Typography variant="h1">Mes quiz</Typography>
    </div>
  );
};
export default Accueil;
