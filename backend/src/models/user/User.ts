import mongoose, { Schema, Document } from 'mongoose';
import { UserRolesEnum } from './Enums';

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  roles: string[];
  createdAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    roles: { type: [String], default: UserRolesEnum.Player },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);


export default mongoose.model<IUser>('User', UserSchema);
