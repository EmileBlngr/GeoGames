import React from 'react';
import { Box, styled } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import CardContinent from '../../components/card/CardContinent';
import { continentsSummary } from '../../utils/geography';
import {
  IContinentConquest,
  IQuizWorldConquestSummary
} from '../../types/worldConquest';
import { IContinentMapping } from '../../types/geography';
import CardCountry from '../../components/card/CardCountry';
import { QuizTypeEnum, QuizTagEnum } from '../../types/quiz';
import { europeBanner, franceFlag } from '../../assets/_export';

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
  const selectedContinent = location.state as IContinentConquest;
  const selectedContinentMapping: IContinentMapping =
    continentsSummary.find(continent => {
      return continent.continentName === selectedContinent.continentName;
    }) || continentsSummary[0];

  const navigate = useNavigate();

  const continent: IContinentConquest = {
    idContinent: '1',
    continentName: 'Europe',
    countriesMastered: 5,
    countries: [
      {
        idCountry: 'FR',
        countryName: 'France',
        picture: europeBanner,
        flag: franceFlag,
        quizzes: [
          {
            idQuiz: 'quiz1',
            title: 'Capitals of France',
            image: 'url/to/image',
            quizType: QuizTypeEnum.Classic,
            quizTag: QuizTagEnum.Geography,
            playerBestScore: 100,
            targetScore: 100
          }
        ]
      },
      {
        idCountry: 'ALL',
        countryName: 'Allemagne',
        picture: europeBanner,
        flag: franceFlag,
        quizzes: [
          {
            idQuiz: 'quiz1',
            title: 'Capitals of France',
            image: 'url/to/image',
            quizType: QuizTypeEnum.Classic,
            quizTag: QuizTagEnum.Geography,
            playerBestScore: 10,
            targetScore: 100
          }
        ]
      }
    ]
  };

  const handleCountryclick = (navigation: string) => {
    navigate(
      `/conquete-du-monde${selectedContinentMapping.navigation}${navigation}`,
      {
        state: selectedContinent.countries.find
      }
    );
  };

  const getMasteredQuizzesNumber = (quizzes: IQuizWorldConquestSummary[]) => {
    if (!quizzes || quizzes.length === 0) return 0;

    return quizzes.reduce((count, quiz) => {
      if (
        quiz.playerBestScore !== undefined &&
        quiz.playerBestScore >= quiz.targetScore
      ) {
        return count + 1;
      }
      return count;
    }, 0);
  };

  const getTotalQuizzesNumber = (quizzes: IQuizWorldConquestSummary[]) => {
    if (!quizzes || quizzes.length === 0) return 0;
    return quizzes.length;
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
      <BoxCountryList>
        {continent.countries.map(country => {
          return (
            <CardCountry
              key={country.idCountry}
              idCountry={country.idCountry}
              countryName={country.countryName}
              quizMastered={getMasteredQuizzesNumber(country.quizzes)}
              totalQuizzes={getTotalQuizzesNumber(country.quizzes)}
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
