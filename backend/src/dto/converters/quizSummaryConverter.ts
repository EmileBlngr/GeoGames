import { IUserProfileDTO } from '../dtos/user/IUserProfileDTO';
import { IUser } from '../../models/user/User';
import { IQuiz } from '../../models/quiz/Quiz';
import { IQuizSummaryDTO } from '../dtos/quiz/IQuizSummaryDTO';

export const convertToQuizSummaryDto = (quizzes: IQuiz[]): IQuizSummaryDTO[] => {

  return quizzes.map((quiz) => ({
    idQuiz: quiz.idQuiz,
    title: quiz.title,
    image: quiz.image,
    author: quiz.author.authorName,
    quizType: quiz.quizType,
    quizTag: quiz.quizTag,
    playerRank: 5,
    playersAmount: quiz.totalPlays
  }));
};
