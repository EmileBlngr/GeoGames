import mongoose, { Schema, Document } from 'mongoose';

export interface IQuizCreated extends Document {
  quizId: string;
  title: string;
  createdAt: Date;
}

export const QuizCreatedSchema = new Schema({
  quizId: { type: String, required: true },
  title: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});