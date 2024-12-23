import {
  afghanistanBanner,
  afghanistanFlag,
  africaBanner,
  algerieBanner,
  algerieFlag,
  americaBanner,
  angolaBanner,
  angolaFlag,
  arabieSaouditeBanner,
  arabieSaouditeFlag,
  armenieBanner,
  armenieFlag,
  asiaBanner,
  azerbaidjanBanner,
  azerbaidjanFlag,
  bahreinBanner,
  bahreinFlag,
  bangladeshBanner,
  bangladeshFlag,
  beninBanner,
  beninFlag,
  bhoutanBanner,
  bhoutanFlag,
  birmanieBanner,
  birmanieFlag,
  botswanaBanner,
  botswanaFlag,
  bruneiBanner,
  bruneiFlag,
  burkinaFasoBanner,
  burkinaFasoFlag,
  burundiBanner,
  burundiFlag,
  cambodgeBanner,
  cambodgeFlag,
  camerounBanner,
  camerounFlag,
  capVertBanner,
  capVertFlag,
  comoresBanner,
  comoresFlag,
  congoBrazzavilleBanner,
  congoBrazzavilleFlag,
  congoKinshasaBanner,
  congoKinshasaFlag,
  coteIvoireBanner,
  coteIvoireFlag,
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
      },
      {
        idCountry: 3,
        countryName: 'Bénin',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: beninBanner,
        flag: beninFlag
      },
      {
        idCountry: 4,
        countryName: 'Botswana',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: botswanaBanner,
        flag: botswanaFlag
      },
      {
        idCountry: 5,
        countryName: 'Burkina Faso',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: burkinaFasoBanner,
        flag: burkinaFasoFlag
      },
      {
        idCountry: 6,
        countryName: 'Burundi',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: burundiBanner,
        flag: burundiFlag
      },
      {
        idCountry: 7,
        countryName: 'Cap Vert',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: capVertBanner,
        flag: capVertFlag
      },
      {
        idCountry: 8,
        countryName: 'Cameroun',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: camerounBanner,
        flag: camerounFlag
      },
      {
        idCountry: 9,
        countryName: 'Comores',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: comoresBanner,
        flag: comoresFlag
      },
      {
        idCountry: 10,
        countryName: 'République du Congo',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: congoBrazzavilleBanner,
        flag: congoBrazzavilleFlag
      },
      {
        idCountry: 11,
        countryName: 'République démocratique du Congo',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: congoKinshasaBanner,
        flag: congoKinshasaFlag
      },
      {
        idCountry: 12,
        countryName: 'Côte d’Ivoire',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: coteIvoireBanner,
        flag: coteIvoireFlag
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
        idCountry: 55,
        countryName: 'Argentine',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: americaBanner,
        flag: franceFlag
      },
      {
        idCountry: 56,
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
        idCountry: 90,
        countryName: 'Afghanistan',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: afghanistanBanner,
        flag: afghanistanFlag
      },
      {
        idCountry: 91,
        countryName: 'Arabie Saoudite',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: arabieSaouditeBanner,
        flag: arabieSaouditeFlag
      },
      {
        idCountry: 92,
        countryName: 'Arménie',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: armenieBanner,
        flag: armenieFlag
      },
      {
        idCountry: 93,
        countryName: 'Azerbaïdjan',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: azerbaidjanBanner,
        flag: azerbaidjanFlag
      },
      {
        idCountry: 94,
        countryName: 'Bahreïn',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: bahreinBanner,
        flag: bahreinFlag
      },
      {
        idCountry: 95,
        countryName: 'Bangladesh',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: bangladeshBanner,
        flag: bangladeshFlag
      },
      {
        idCountry: 96,
        countryName: 'Bhoutan',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: bhoutanBanner,
        flag: bhoutanFlag
      },
      {
        idCountry: 97,
        countryName: 'Birmanie',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: birmanieBanner,
        flag: birmanieFlag
      },
      {
        idCountry: 98,
        countryName: 'Brunei',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: bruneiBanner,
        flag: bruneiFlag
      },
      {
        idCountry: 99,
        countryName: 'Cambodge',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: cambodgeBanner,
        flag: cambodgeFlag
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
        idCountry: 138,
        countryName: 'Allemagne',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: europeBanner,
        flag: franceFlag
      },
      {
        idCountry: 139,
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
        idCountry: 182,
        countryName: 'Australie',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: oceaniaBanner,
        flag: franceFlag
      },
      {
        idCountry: 183,
        countryName: 'Nouvelle-Zélande',
        quizzesMastered: 0,
        totalQuizzes: 0,
        picture: oceaniaBanner,
        flag: franceFlag
      }
    ]
  }
];
