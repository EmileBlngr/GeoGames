import React from 'react';
import { Box, styled, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CardContinent from '../../components/card/CardContinent';
import { continentsSummary } from '../../utils/geography';
import { IContinentMapping } from '../../types/geography';
import { QuizTagEnum, QuizTypeEnum } from '../../types/quiz';
import { IWorldConquest } from '../../types/worldConquest';
import { europeBanner, franceFlag } from '../../assets/_export';

const PageTitle = styled(Typography)(() => ({
  paddingBottom: 25,
  paddingTop: 60
}));

const worldConquest: IWorldConquest = {
  continents: [
    {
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
              playerBestScore: 80,
              targetScore: 100
            }
          ]
        }
      ]
    }
  ]
};

const WorldConquest = () => {
  const navigate = useNavigate();

  const handleContinentclick = (navigation: string) => {
    navigate(`/conquete-du-monde${navigation}`, {
      state: worldConquest.continents[0]
    });
  };

  return (
    <Box sx={{ paddingBottom: 10 }}>
      <PageTitle variant="h1" sx={{ paddingTop: 0 }}>
        Conquête du monde
      </PageTitle>
      {continentsSummary.map((continent: IContinentMapping) => {
        return (
          <CardContinent
            key={continent.continentName}
            continentName={continent.continentName}
            countriesMastered={18}
            totalCountries={continent.totalCountries}
            picture={continent.picture}
            layerColor={continent.layerColor}
            handleClick={() => handleContinentclick(continent.navigation)}
          />
        );
      })}
    </Box>
  );
};
export default WorldConquest;
