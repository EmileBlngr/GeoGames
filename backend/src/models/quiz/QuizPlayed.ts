import { Schema, Document } from 'mongoose';

export interface IQuizPlayed extends Document {
  quizId: string;
  quizName: string;
  bestScore: number;
  bestScoreDate: Date | null;
  lastPlayedAt: Date | null;
  playCount: number;
  ranking: number;
}

export const QuizPlayedSchema = new Schema({
  quizId: { type: String, required: true },
  quizName: { type: String, required: true },
  bestScore: { type: Number, default: 0 },
  bestScoreDate: { type: Date, default: null },
  lastPlayedAt: { type: Date, default: null },
  playCount: { type: Number, default: 0 },
  ranking: { type: Number, default: null },
});