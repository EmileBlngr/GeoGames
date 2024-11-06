import { IContinentMapping } from '../types/geography';
import {
  africaCountriesNumber,
  americaCountriesNumber,
  asiaCountriesNumber,
  europeCountriesNumber,
  oceaniaCountriesNumber
} from './constants';

export const continentsAbstract: IContinentMapping[] = [
  {
    continentName: 'Afrique',
    totalCountries: africaCountriesNumber,
    countriesMastered: 0
  },
  {
    continentName: 'Amérique',
    totalCountries: americaCountriesNumber,
    countriesMastered: 0
  },
  {
    continentName: 'Asie',
    totalCountries: asiaCountriesNumber,
    countriesMastered: 0
  },
  {
    continentName: 'Europe',
    totalCountries: europeCountriesNumber,
    countriesMastered: 0
  },
  {
    continentName: 'Océanie',
    totalCountries: oceaniaCountriesNumber,
    countriesMastered: 0
  }
];
