import React from 'react';
import { Box, styled, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';
import CardContinent from '../../components/card/CardContinent';
import { continentsAbstract } from '../../utils/geography';
import { IContinentConquest } from '../../types/worldConquest';
import { IContinentMapping } from '../../types/geography';

const PageTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const Continent = () => {
  const location = useLocation();
  const selectedContinent = location.state as IContinentConquest;
  const selectedContinentMapping: IContinentMapping =
    continentsAbstract.find(continent => {
      return continent.continentName === selectedContinent.continentName;
    }) || continentsAbstract[0];
  return (
    <Box sx={{ paddingBottom: 10 }}>
      <CardContinent
        key={selectedContinentMapping.continentName}
        continentName={selectedContinentMapping.continentName}
        countriesMastered={18}
        totalCountries={selectedContinentMapping.totalCountries}
        picture={selectedContinentMapping.picture}
        layerColor={selectedContinentMapping.layerColor}
      />
    </Box>
  );
};
export default Continent;
