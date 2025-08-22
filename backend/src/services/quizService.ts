import { convertToQuizSummaryDto } from '../dto/converters/quizSummaryConverter';
import { IQuizSummaryDTO } from '../dto/dtos/quiz/IQuizSummaryDTO';
import { IQuiz } from '../models/quiz/Quiz';
import { QuizRepository } from '../repositories/QuizRepository';

export class QuizService {
  private quizRepository: QuizRepository;
  constructor() {
    this.quizRepository = new QuizRepository();
  }

  async getRecentlyPlayedQuizzes(idUser: string, limit: number) {
    return ;
  }
    async getMostPopularQuizzes(idUser: string, limit: number): Promise<IQuizSummaryDTO[]> {
        const mostPopularQuizzes: IQuiz[] = await this.quizRepository.findMostPopularQuizzes(limit);
        const mostPopularQuizzesDTO: IQuizSummaryDTO[] = convertToQuizSummaryDto(mostPopularQuizzes);
        return mostPopularQuizzesDTO;
    }
}