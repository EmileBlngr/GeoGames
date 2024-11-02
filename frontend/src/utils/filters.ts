import { IFiltersQuiz, OrderEnum, SortByOptionsEnum } from '../types/quiz';

export const defaultFilters: IFiltersQuiz = {
  title: '',
  author: '',
  quizType: undefined,
  quizTag: undefined,
  sortBy: SortByOptionsEnum.Popularity,
  order: OrderEnum.Descending
};
