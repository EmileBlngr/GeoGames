import { QuizTagEnum, QuizTypeEnum } from "../../../models/quiz/Enums";

export interface IQuizSummaryDTO {
  idQuiz: string;
  title: string;
  image: string;
  author: string;
  quizType: QuizTypeEnum;
  quizTag: QuizTagEnum;
  playerRank?: number;
  playersAmount?: number;
}
  