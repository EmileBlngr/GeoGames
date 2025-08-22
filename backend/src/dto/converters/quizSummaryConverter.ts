import { IQuiz } from '../../models/quiz/Quiz';
import { IQuizSummaryDTO } from '../dtos/quiz/IQuizSummaryDTO';

export const convertToQuizSummaryDto = (
  quizzes: IQuiz[],
  playedMap: Map<string, number>
): IQuizSummaryDTO[] => {
  return quizzes.map((quiz) => {
    const playerRank = playedMap.get(quiz.idQuiz.toString());
    
    return {
      idQuiz: quiz.idQuiz,
      title: quiz.title,
      image: quiz.image,
      author: quiz.author.authorName,
      quizType: quiz.quizType,
      quizTag: quiz.quizTag,
      playerRank,
      playersAmount: quiz.totalPlays,
    };
  });
};
