import React, { useEffect } from 'react';
import { Box, styled, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CardContinent from '../../components/banner/BannerContinent';
import { continentsSummary } from '../../utils/worldConquest';
import { IContinentMapping } from '../../types/worldConquest';
import {
  fetchContinentsSummary,
  worldConquestStore
} from '../../store/slices/worldConquestSlice';
import { AppDispatch } from '../../store/store';
import { enrichContinentsMapping } from './worldConquestHelper';

const PageTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const WorldConquest = () => {
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchContinentsSummary({ idUser: 'tempId' }));
  }, [dispatch]);

  const handleContinentClick = (navigation: string) => {
    navigate(`/conquete-du-monde/${navigation}`);
  };

  const { continents } = useSelector(worldConquestStore);
  const enrichedContinents = enrichContinentsMapping(
    continentsSummary,
    continents
  );

  return (
    <Box sx={{ paddingBottom: 10 }}>
      <PageTitle variant="h1" sx={{ paddingTop: 0 }}>
        Conquête du monde
      </PageTitle>
      {enrichedContinents.map((continent: IContinentMapping) => {
        return (
          <CardContinent
            key={continent.continentName}
            continentName={continent.continentName}
            countriesMastered={continent.countriesMastered}
            totalCountries={continent.totalCountries}
            picture={continent.picture}
            layerColor={continent.layerColor}
            handleClick={() =>
              handleContinentClick(continent.continentName.toLowerCase())
            }
          />
        );
      })}
    </Box>
  );
};
export default WorldConquest;
