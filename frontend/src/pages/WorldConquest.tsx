import React from 'react';
import { Box, styled, Typography } from '@mui/material';
import CardContinent from '../components/card/CardContinent';

const PageTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const WorldConquest = () => {
  return (
    <Box sx={{ paddingBottom: 10 }}>
      <PageTitle variant="h1" sx={{ paddingTop: 0 }}>
        Conquête du monde
      </PageTitle>
      <CardContinent
        continentName="Europe"
        countriesMasteredNumber={18}
        countriesNumber={51}
      />
    </Box>
  );
};
export default WorldConquest;
