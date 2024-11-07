import React from 'react';
import { Box, styled, Typography } from '@mui/material';
import CardContinent from '../components/card/CardContinent';
import { continentsAbstract } from '../utils/geography';
import { IContinentMapping } from '../types/geography';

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
      {continentsAbstract.map((continent: IContinentMapping) => {
        return (
          <CardContinent
            key={continent.continentName}
            continentName={continent.continentName}
            countriesMastered={18}
            totalCountries={continent.totalCountries}
            picture={continent.picture}
            layerColor={continent.layerColor}
            navigation={continent.navigation}
          />
        );
      })}
    </Box>
  );
};
export default WorldConquest;
