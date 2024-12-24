import React, { useEffect } from 'react';
import { Box, LinearProgress, styled } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CardContinent from '../../components/banner/BannerContinent';
import { continentsBase } from '../../utils/worldConquest';
import { IContinentDetailedMapping } from '../../types/worldConquest';
import CardCountry from '../../components/card/CardCountry';
import { AppDispatch } from '../../store/store';
import {
  fetchContinent,
  worldConquestStore
} from '../../store/slices/worldConquestSlice';
import { enrichContinentMapping } from './worldConquestHelper';
import { backgroundGeoGames } from '../../assets/_export';
import { blue } from '../../theme';

const BoxCountryList = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 30,
  paddingBottom: 30,
  justifyContent: 'center'
}));

const Continent = () => {
  const location = useLocation();
  const continentName = decodeURIComponent(
    location.pathname.split('/').pop() || ''
  );
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    dispatch(
      fetchContinent({
        idUser: 'tempId',
        continentName: continentName
      })
    );
  }, [dispatch]);

  const { continent } = useSelector(worldConquestStore);
  const selectedContinentMapping = continentsBase.find(
    c => c.continentName.toLowerCase() === continentName
  );

  const enrichedContinent: IContinentDetailedMapping | null =
    selectedContinentMapping && continent
      ? enrichContinentMapping(selectedContinentMapping, continent)
      : null;
  const handleCountryclick = (navigation: string) => {
    navigate(`/conquete-du-monde/${continentName}/${navigation}`);
  };
  return (
    <Box sx={{ paddingBottom: 10 }}>
      {!enrichedContinent && (
        <Box paddingBlock={2}>
          <LinearProgress />
        </Box>
      )}

      <CardContinent
        key={
          enrichedContinent?.continentName ??
          selectedContinentMapping?.continentName
        }
        continentName={
          enrichedContinent?.continentName ||
          selectedContinentMapping?.continentName ||
          continentName
        }
        countriesMastered={enrichedContinent?.countriesMastered ?? 0}
        totalCountries={
          enrichedContinent?.totalCountries ||
          selectedContinentMapping?.totalCountries ||
          0
        }
        picture={
          enrichedContinent?.picture ||
          selectedContinentMapping?.picture ||
          backgroundGeoGames
        }
        layerColor={
          enrichedContinent?.layerColor ||
          selectedContinentMapping?.layerColor ||
          blue
        }
      />
      <BoxCountryList>
        {enrichedContinent
          ? enrichedContinent?.countries.map(country => {
              return (
                <CardCountry
                  key={country.idCountry}
                  countryName={country.countryName}
                  quizMastered={country.quizzesMastered}
                  totalQuizzes={country.totalQuizzes}
                  picture={country.picture}
                  flag={country.flag}
                  handleClick={() =>
                    handleCountryclick(country.countryName.toLowerCase())
                  }
                />
              );
            })
          : selectedContinentMapping?.countries.map(country => {
              return (
                <CardCountry
                  key={country.idCountry}
                  countryName={country.countryName}
                  quizMastered={country.quizzesMastered}
                  totalQuizzes={country.totalQuizzes}
                  picture={country.picture}
                  flag={country.flag}
                  handleClick={() =>
                    handleCountryclick(country.countryName.toLowerCase())
                  }
                />
              );
            })}
      </BoxCountryList>
    </Box>
  );
};
export default Continent;
