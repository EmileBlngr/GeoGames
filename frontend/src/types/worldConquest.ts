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
  idCountry: string;
  countryName: string;
  quizzes: IQuizWorldConquestSummary[];
  picture: string;
  flag: string;
}

export interface IContinentConquest {
  idContinent: string;
  continentName: string;
  countriesMastered: number;
  countries: ICountryConquest[];
}

export interface IWorldConquest {
  continents: IContinentConquest[];
}
