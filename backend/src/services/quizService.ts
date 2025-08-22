import { convertToQuizSummaryDto } from '../dto/converters/quizSummaryConverter';
import { IQuizSummaryDTO } from '../dto/dtos/quiz/IQuizSummaryDTO';
import { QuestionTypeEnum } from '../models/question/Enums';
import { QuizTagEnum, QuizTypeEnum } from '../models/quiz/Enums';
import Quiz, { IQuiz } from '../models/quiz/Quiz';
import { IUser } from '../models/user/User';
import { QuizRepository } from '../repositories/QuizRepository';
import { UserRepository } from '../repositories/UserRepository';

export class QuizService {
  private quizRepository: QuizRepository;
  private userRepository: UserRepository;

  constructor() {
    this.quizRepository = new QuizRepository();
    this.userRepository = new UserRepository();
  }

  async getRecentlyPlayedQuizzes(idUser: string, limit: number) {
    return ;
  }
  async getMostPopularQuizzes(idUser: string, limit: number): Promise<IQuizSummaryDTO[]> {
    await this.createTestQuizzes();
    const mostPopularQuizzes: IQuiz[] = await this.quizRepository.findMostPopularQuizzes(limit);
    const user = await this.userRepository.findById(idUser);
    if (!user) throw new Error("User not found");
    const playedMap = new Map<string, number>();
    for (const played of user.quizzesPlayed) {
      playedMap.set(played.quizId.toString(), played.ranking); 
    }

    return convertToQuizSummaryDto(mostPopularQuizzes, playedMap);
  }

  private async createTestQuizzes() {
  const existingQuiz = await Quiz.findOne({ title: 'Quiz Test 1' }).exec();
  if (!existingQuiz) {
    const testQuizzes: Partial<IQuiz>[] = [
      {
        idQuiz: 'test-quiz-001',
        title: 'Quiz Test 1',
        image: 'https://via.placeholder.com/150',
        author: { idAuthor: '68a755f86531097f64dc156d', authorName: 'Nateek' },
        quizType: QuizTypeEnum.Classic,
        quizTag: QuizTagEnum.GeneralKnowledge,
        totalPlays: 5,
        questions: [
          {
            idQuestion: 'q1',
            questionType: QuestionTypeEnum.SimpleAnswer,
            timerEnabled: true,
            timerSeconds: 30,
            statement: 'Quelle est la capitale de la France ?',
            possibleAnswers: [
              { idAnswer: 'a1', answer: 'Paris' },
              { idAnswer: 'a2', answer: 'Londres' },
              { idAnswer: 'a3', answer: 'Berlin' }
            ]
          }
        ]
      },
      {
        idQuiz: 'test-quiz-002',
        title: 'Quiz Test 2',
        image: 'https://via.placeholder.com/150',
        author: { idAuthor: '68a755f86531097f64dc156d', authorName: 'Nateek' },
        quizType: QuizTypeEnum.Classic,
        quizTag: QuizTagEnum.GeneralKnowledge,
        totalPlays: 12,
        questions: [
          {
            idQuestion: 'q1',
            questionType: QuestionTypeEnum.TextAnswer,
            timerEnabled: false,
            timerSeconds: 0,
            statement: 'Écris le mot "Bonjour" en anglais'
          }
        ]
      },
      {
        idQuiz: 'test-quiz-003',
        title: 'Quiz Test 3',
        image: 'https://via.placeholder.com/150',
        author: { idAuthor: '68a755f86531097f64dc156d', authorName: 'Nateek' },
        quizType: QuizTypeEnum.Classic,
        quizTag: QuizTagEnum.GeneralKnowledge,
        totalPlays: 8,
        questions: [
          {
            idQuestion: 'q1',
            questionType: QuestionTypeEnum.MultipleAnswers,
            timerEnabled: true,
            timerSeconds: 20,
            statement: 'Sélectionne les capitales européennes',
            possibleAnswers: [
              { idAnswer: 'a1', answer: 'Paris' },
              { idAnswer: 'a2', answer: 'Tokyo' },
              { idAnswer: 'a3', answer: 'Berlin' },
              { idAnswer: 'a4', answer: 'Londres' }
            ]
          }
        ]
      },
      {
        idQuiz: 'test-quiz-004',
        title: 'Quiz Test 4',
        image: 'https://via.placeholder.com/150',
        author: { idAuthor: '68a755f86531097f64dc156d', authorName: 'Nateek' },
        quizType: QuizTypeEnum.Classic,
        quizTag: QuizTagEnum.GeneralKnowledge,
        totalPlays: 3,
        questions: [
          {
            idQuestion: 'q1',
            questionType: QuestionTypeEnum.SimpleAnswer,
            timerEnabled: false,
            timerSeconds: 0,
            statement: 'Quelle est la couleur du ciel ?',
            possibleAnswers: [
              { idAnswer: 'a1', answer: 'Bleu' },
              { idAnswer: 'a2', answer: 'Vert' }
            ]
          }
        ]
      },
      {
        idQuiz: 'test-quiz-005',
        title: 'Quiz Test 5',
        image: 'https://via.placeholder.com/150',
        author: { idAuthor: '68a755f86531097f64dc156d', authorName: 'Nateek' },
        quizType: QuizTypeEnum.Classic,
        quizTag: QuizTagEnum.GeneralKnowledge,
        totalPlays: 7,
        questions: [
          {
            idQuestion: 'q1',
            questionType: QuestionTypeEnum.TextAnswer,
            timerEnabled: false,
            timerSeconds: 0,
            statement: 'Quel est le résultat de 2 + 2 ?'
          }
        ]
      }
    ];

    await Quiz.insertMany(testQuizzes);
    }
  }


}