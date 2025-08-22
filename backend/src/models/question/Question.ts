import { Schema } from "mongoose";
import { QuestionTypeEnum } from "./Enums";

export interface IPossibleAnswer {
  idAnswer: string;
  answer: string;
}

export const PossibleAnswerSchema = new Schema<IPossibleAnswer>({
  idAnswer: { type: String, required: true },
  answer: { type: String, required: true },
});


export interface IQuestion {
  idQuestion: string;
  questionType: QuestionTypeEnum;
  timerEnabled: boolean;
  timerSeconds: number;
  statement: string;
  image?: string;
  possibleAnswers?: IPossibleAnswer[];
}

export const QuestionSchema = new Schema<IQuestion>({
  idQuestion: { type: String, required: true },
  questionType: { type: String, enum: Object.values(QuestionTypeEnum), required: true },
  timerEnabled: { type: Boolean, default: false },
  timerSeconds: { type: Number, default: 0 },
  statement: { type: String, required: true },
  image: { type: String, default: null },
  possibleAnswers: { type: [PossibleAnswerSchema], default: [] },
});