export interface IUserProfileDTO {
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
      totalPlayerAmount: number;
      ranking: number | null;
      lastPlayedAt: Date | null;
    }[];
  }
  