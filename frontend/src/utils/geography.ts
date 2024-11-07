import {
  africaBanner,
  americaBanner,
  asiaBanner,
  europeBanner,
  oceaniaBanner
} from '../assets/_export';
import { IContinentMapping } from '../types/geography';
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

export const continentsAbstract: IContinentMapping[] = [
  {
    continentName: 'Europe',
    totalCountries: europeCountriesNumber,
    countriesMastered: 0,
    picture: europeBanner,
    layerColor: europeBlue,
    navigation: '/europe'
  },
  {
    continentName: 'Asie',
    totalCountries: asiaCountriesNumber,
    countriesMastered: 0,
    picture: asiaBanner,
    layerColor: asiaRed,
    navigation: '/asie'
  },
  {
    continentName: 'Amérique',
    totalCountries: americaCountriesNumber,
    countriesMastered: 0,
    picture: americaBanner,
    layerColor: americaGreen,
    navigation: '/amerique'
  },
  {
    continentName: 'Afrique',
    totalCountries: africaCountriesNumber,
    countriesMastered: 0,
    picture: africaBanner,
    layerColor: africaOrange,
    navigation: '/afrique'
  },
  {
    continentName: 'Océanie',
    totalCountries: oceaniaCountriesNumber,
    countriesMastered: 0,
    picture: oceaniaBanner,
    layerColor: oceaniaPurple,
    navigation: '/oceanie'
  }
];
