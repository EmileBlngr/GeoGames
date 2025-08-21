/* eslint-disable no-unused-vars */
export interface IUser {
  id: string;
  username: string;
  email: string;
  roles: UserRolesEnum[];
  avatarColor: string;
  country: string;
  registrationDate: Date;
}

export interface IUserProfile {
  username: string;
  country: string;
  registrationDate: Date;
  avatarColor: string;
  quizzesPlayedCount: number;
  distinctQuizzesPlayed: number;
  quizzesCreatedCount: number;
  countriesMastered: number;
  quizzesCreated: { quizId: string; quizName: string; createdAt: Date }[];
  topRankedQuizzesPlayed: {
    quizId: string;
    quizName: string;
    bestScore: number;
    ranking: number;
    totalPlayerAmount: number;
    lastPlayedAt: Date | null;
  }[];
}

export enum UserRolesEnum {
  Admin = 1,
  Player = 2
}
