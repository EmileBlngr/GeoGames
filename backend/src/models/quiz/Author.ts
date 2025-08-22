import { Schema } from "mongoose";

export interface IAuthor {
  idAuthor: string;
  authorName: string;
}

export const AuthorSchema = new Schema<IAuthor>({
  idAuthor: { type: String, required: true },
  authorName: { type: String, required: true },
});
