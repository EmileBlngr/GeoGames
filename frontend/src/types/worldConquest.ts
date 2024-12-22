import { QuizTagEnum, QuizTypeEnum } from './quiz';

export interface IQuizWorldConquestSummary {
  idQuiz: string;
  title: string;
  image: string;
  quizType: QuizTypeEnum;
  quizTag: QuizTagEnum;
  playerBestScore?: number;
  targetScore: number;
}

export interface ICountryConquest {
  idCountry: number;
  countryName: string;
  quizzes: IQuizWorldConquestSummary[];
  picture: string;
  flag: string;
}

export interface ICountrySummaryConquest {
  idCountry: string;
  countryName: string;
  quizzesMastered: number;
  totalQuizzes: number;
}

export interface IContinentSummaryConquest {
  idContinent: number;
  continentName: string;
  countriesMastered: number;
}

export interface IContinentConquest {
  idContinent: number;
  continentName: string;
  countriesMastered: number;
  countries: ICountrySummaryConquest[];
}

export interface IWorldConquest {
  continents: IContinentSummaryConquest[];
}

//#region mapping types

export type ICountrySummaryMapping = {
  idCountry: number;
  countryName: string;
  quizzesMastered: number;
  totalQuizzes: number;
  picture: string;
  flag: string;
};

export type IContinentMapping = {
  idContinent: number;
  continentName: string;
  countriesMastered: number;
  totalCountries: number;
  picture: string;
  layerColor: string;
};

export type IContinentDetailedMapping = {
  idContinent: number;
  continentName: string;
  countriesMastered: number;
  totalCountries: number;
  picture: string;
  layerColor: string;
  countries: ICountrySummaryMapping[];
};
