import mongoose, { Schema, Document } from 'mongoose';
import { UserRolesEnum } from './Enums';
import { IQuizPlayed, QuizPlayedSchema } from '../quiz/QuizPlayed';
import { IQuizCreated, QuizCreatedSchema } from '../quiz/QuizCreated';

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  isGoogleLogin: boolean;
  roles: string[];
  lastLoginDate: Date | null;
  country: string | null;  
  avatarColor: string;   
  quizzesPlayed: IQuizPlayed[];
  quizzesCreated: IQuizCreated[];  
  createdAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    isGoogleLogin: { type: Boolean, default: false },
    roles: { type: [String], default: [UserRolesEnum.Player] },
    lastLoginDate: { type: Date, default: Date.now },
    country: { type: String, default: null },
    avatarColor: { type: String, default: '#0033A0' },
    quizzesPlayed: {
      type: [QuizPlayedSchema],
      default: [],
    },
    quizzesCreated: {
      type: [QuizCreatedSchema],
      default: [],
    },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);