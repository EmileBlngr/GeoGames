/* eslint-disable no-unused-vars */
import { SelectOption } from '../types/crosscuttings';
import {
  IFiltersQuiz,
  OrderEnum,
  QuizTagEnum,
  SortByOptionsEnum
} from '../types/quiz';

export const defaultFilters: IFiltersQuiz = {
  title: '',
  author: '',
  quizType: undefined,
  quizTag: undefined,
  sortBy: SortByOptionsEnum.Popularity,
  order: OrderEnum.Descending
};

export const quizTagOptions: SelectOption[] = [
  { value: 'All', label: 'Tous' },
  ...Object.entries(QuizTagEnum).map(([key, value]) => ({
    value: key,
    label: value as string
  }))
];

export enum QuizTagFiltersOptions {
  All = 'Tous',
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

export enum QuizTypeFiltersOptions {
  All = 'Tous',
  Marathon = 'Marathon',
  Classic = 'Classique'
}
