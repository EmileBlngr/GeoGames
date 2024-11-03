import {
  QuizTagFiltersOptions,
  QuizTypeFiltersOptions
} from '../utils/filters';

/* eslint-disable no-unused-vars */
export interface IQuizAbstract {
  idQuiz: string;
  title: string;
  image: string;
  author: string;
  quizType: QuizTypeEnum;
  quizTag: QuizTagEnum;
  playerRank?: number;
  playersAmount?: number;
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
