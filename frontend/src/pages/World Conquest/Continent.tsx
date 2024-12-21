import React from 'react';
import { Box, styled } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import CardContinent from '../../components/card/CardContinent';
import { continentsAbstract } from '../../utils/geography';
import { IContinentConquest } from '../../types/worldConquest';
import { IContinentMapping } from '../../types/geography';
import CardCountry from '../../components/card/CardCountry';

const Continent = () => {
  const location = useLocation();
  const selectedContinent = location.state as IContinentConquest;
  const selectedContinentMapping: IContinentMapping =
    continentsAbstract.find(continent => {
      return continent.continentName === selectedContinent.continentName;
    }) || continentsAbstract[0];

  const navigate = useNavigate();

  const handleCountryclick = (navigation: string) => {
    navigate(
      `/conquete-du-monde${selectedContinentMapping.navigation}${navigation}`,
      {
        state: selectedContinent.countries.find
      }
    );
  };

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
      <CardCountry
        idCountry=""
        countryName=""
        quizMastered={0}
        totalQuizzes={0}
        picture=""
        handleClick={() => handleCountryclick('france')}
      />
    </Box>
  );
};
export default Continent;
