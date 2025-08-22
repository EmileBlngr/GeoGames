import mongoose, { Schema, Document } from 'mongoose';
import { IQuestion, QuestionSchema } from '../question/Question';
import { QuizTagEnum, QuizTypeEnum } from './Enums';
import { AuthorSchema, IAuthor } from './Author';

export interface IQuiz extends Document {
  idQuiz: string;
  title: string;
  image: string;
  author: IAuthor;
  quizType: QuizTypeEnum;
  quizTag: QuizTagEnum;
  questions: IQuestion[];
  createdAt: Date;
  updatedAt: Date;
  totalPlays: number;
}

export const QuizSchema = new Schema<IQuiz>(
  {
    idQuiz: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    image: { type: String, default: '' },
    author: { type: AuthorSchema, required: true },
    quizType: { type: String, enum: Object.values(QuizTypeEnum), required: true },
    quizTag: { type: String, enum: Object.values(QuizTagEnum), required: true },
    questions: { type: [QuestionSchema], default: [] },
    totalPlays: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<IQuiz>('Quiz', QuizSchema);
