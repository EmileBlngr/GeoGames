import {
  QuizTagFiltersOptions,
  QuizTypeFiltersOptions
} from '../utils/filters';

/* eslint-disable no-unused-vars */
export interface IQuizSummary {
  idQuiz: string;
  title: string;
  image: string;
  author: string;
  quizType: QuizTypeEnum;
  quizTag: QuizTagEnum;
  playerRank?: number;
  playersAmount?: number;
}

export interface IQuizDetail {
  idQuiz: string;
  title: string;
  image: string;
  idAuthor: string;
  author: string;
  quizType: QuizTypeEnum;
  quizTag: QuizTagEnum;
  playerRank?: number;
  playersAmount?: number;
  playerBestScore?: number;
  totalQuestions: number;
  quizGlobalRankInformations: IQuizGlobalRankInformations;
}

export interface IQuizGlobalRankInformations {
  totalPlays: number;
  averageScore: number;
  top10: IPlayerRankEntry[];
  tiesWith10th?: number; // Amount of players with the same score as the 10th player but who don't appear in the ranking
}

export interface IPlayerRankEntry {
  playerId: string;
  bestScore: number;
  username: string;
}

export enum QuizTypeEnum {
  Marathon = 'Marathon',
  Classic = 'Classique'
}

export enum QuizTagEnum {
  Geography = 'Géographie',
  History = 'Histoire',
  Science = 'Sciences',
  Culture = 'Culture',
  Politics = 'Politique',
  Economy = 'Économie',
  Environment = 'Environnement',
  Arts = 'Arts',
  Technology = 'Technologie',
  Other = 'Autres'
}

export enum QuizLabelActionEnum {
  Play = 'Jouer',
  PlayAgain = 'Rejouer',
  ShowDetail = 'Voir détails'
}

export enum SortByOptionsEnum {
  Popularity = 'Popularité',
  Date = 'Date',
  Alphabetical = 'Alphabétique'
}
export enum OrderEnum {
  Ascending = 'Croissant',
  Descending = 'Décroissant'
}

export interface IFiltersQuiz {
  title: string;
  author: string;
  quizType?: QuizTypeFiltersOptions;
  quizTag?: QuizTagFiltersOptions;
  sortBy: SortByOptionsEnum;
  order: OrderEnum;
}
