/* eslint-disable no-unused-vars */
export interface IQuestionClassic {
  idQuestion: string;
  questionType: QuestionTypeEnum;
  timerEnabled: boolean;
  timerSeconds: number;
  statement: string;
  image?: string;
  possibleAnswers?: IPossibleAnswer[];
}

export interface IPossibleAnswer {
  idAnswer: string;
  answer: string;
}

export enum QuestionTypeEnum {
  SimpleAnswer = 'Réponse simple',
  MultipleAnswers = 'Réponses multiples',
  TextAnswer = 'Réponse textuelle'
}
