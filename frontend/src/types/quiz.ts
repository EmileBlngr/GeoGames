/* eslint-disable no-unused-vars */
export interface IQuizAbstract {
  idQuiz: string;
  title: string;
  image: string;
  author: string;
  quizType: QuizTypeEnum;
  playerRank?: number;
  playersAmount?: number;
}

export enum QuizTypeEnum {
  Marathon = 'Marathon',
  Classique = 'Classique'
}
