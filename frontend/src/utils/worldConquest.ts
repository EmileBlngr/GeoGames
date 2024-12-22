import {
  africaBanner,
  algerieBanner,
  algerieFlag,
  americaBanner,
  angolaBanner,
  angolaFlag,
  asiaBanner,
  europeBanner,
  franceFlag,
  oceaniaBanner
} from '../assets/_export';

import {
  africaCountriesNumber,
  americaCountriesNumber,
  asiaCountriesNumber,
  europeCountriesNumber,
  oceaniaCountriesNumber
} from './constants';
import {
  africaOrange,
  americaGreen,
  asiaRed,
  europeBlue,
  oceaniaPurple
} from '../theme';
import {
  IContinentMapping,
  IContinentDetailedMapping
} from '../types/worldConquest';

export const continentsSummary: IContinentMapping[] = [
  {
    idContinent: 1,
    continentName: 'Afrique',
    totalCountries: africaCountriesNumber,
    countriesMastered: 0,
    picture: africaBanner,
    layerColor: africaOrange
  },
  {
    idContinent: 2,
    continentName: 'Amérique',
    totalCountries: americaCountriesNumber,
    countriesMastered: 0,
    picture: americaBanner,
    layerColor: americaGreen
  },
  {
    idContinent: 3,
    continentName: 'Asie',
    totalCountries: asiaCountriesNumber,
    countriesMastered: 0,
    picture: asiaBanner,
    layerColor: asiaRed
  },
  {
    idContinent: 4,
    continentName: 'Europe',
    totalCountries: europeCountriesNumber,
    countriesMastered: 0,
    picture: europeBanner,
    layerColor: europeBlue
  },
  {
    idContinent: 5,
    continentName: 'Océanie',
    totalCountries: oceaniaCountriesNumber,
    countriesMastered: 0,
    picture: oceaniaBanner,
    layerColor: oceaniaPurple
  }
];

export const continentsBase: IContinentDetailedMapping[] = [
  {
    idContinent: 1,
    continentName: 'Afrique',
    totalCountries: africaCountriesNumber,
    countriesMastered: 0,
    picture: africaBanner,
    layerColor: africaOrange,
    countries: [
      {
        idCountry: 1,
        countryName: 'Algérie',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: algerieBanner,
        flag: algerieFlag
      },
      {
        idCountry: 2,
        countryName: 'Angola',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: angolaBanner,
        flag: angolaFlag
      }
    ]
  },
  {
    idContinent: 2,
    continentName: 'Amérique',
    totalCountries: americaCountriesNumber,
    countriesMastered: 0,
    picture: americaBanner,
    layerColor: americaGreen,
    countries: [
      {
        idCountry: 1,
        countryName: 'Argentine',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: americaBanner,
        flag: franceFlag
      },
      {
        idCountry: 2,
        countryName: 'Brésil',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: americaBanner,
        flag: franceFlag
      }
    ]
  },
  {
    idContinent: 3,
    continentName: 'Asie',
    totalCountries: asiaCountriesNumber,
    countriesMastered: 0,
    picture: asiaBanner,
    layerColor: asiaRed,
    countries: [
      {
        idCountry: 1,
        countryName: 'Chine',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: asiaBanner,
        flag: franceFlag
      },
      {
        idCountry: 2,
        countryName: 'Inde',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: asiaBanner,
        flag: franceFlag
      }
    ]
  },
  {
    idContinent: 4,
    continentName: 'Europe',
    totalCountries: europeCountriesNumber,
    countriesMastered: 0,
    picture: europeBanner,
    layerColor: europeBlue,
    countries: [
      {
        idCountry: 1,
        countryName: 'Allemagne',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: europeBanner,
        flag: franceFlag
      },
      {
        idCountry: 2,
        countryName: 'France',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: europeBanner,
        flag: franceFlag
      }
    ]
  },
  {
    idContinent: 5,
    continentName: 'Océanie',
    totalCountries: oceaniaCountriesNumber,
    countriesMastered: 0,
    picture: oceaniaBanner,
    layerColor: oceaniaPurple,
    countries: [
      {
        idCountry: 1,
        countryName: 'Australie',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: oceaniaBanner,
        flag: franceFlag
      },
      {
        idCountry: 2,
        countryName: 'Nouvelle-Zélande',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: oceaniaBanner,
        flag: franceFlag
      }
    ]
  }
];
