import mongoose, { Schema, Document } from 'mongoose';

// Interface TypeScript pour typer les utilisateurs
export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  roles: string[];
  createdAt: Date;
}

// Schéma Mongoose
const UserSchema: Schema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Stocké sous forme hashée
    roles: { type: [String], default: ['user'] }, // Rôles par défaut
    createdAt: { type: Date, default: Date.now }, // Date de création automatique
  },
  { timestamps: true } // Ajoute createdAt et updatedAt automatiquement
);

// Crée le modèle Mongoose
export default mongoose.model<IUser>('User', UserSchema);
