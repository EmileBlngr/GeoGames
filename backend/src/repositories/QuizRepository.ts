import Quiz, { IQuiz } from '../models/quiz/Quiz';
import User, { IUser } from '../models/user/User';
import { GenericRepository } from './GenericRepository';

export class QuizRepository extends GenericRepository<IQuiz> {
  constructor() {
    super(Quiz);
  }

    async findMostPopularQuizzes(limit: number): Promise<IQuiz[]> {
      return this.model.find({}).sort({ totalPlays: -1 }).limit(limit).exec();
    }
}
