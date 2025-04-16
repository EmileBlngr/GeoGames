export interface IUserProfileDTO {
    username: string;
    country: string;
    registrationDate: Date;
    avatarColor: string;
    quizzesPlayedCount: number;
    distinctQuizzesPlayed: number;
    quizzesCreatedCount: number;
    countriesMastered: number;
    quizzesCreated: { quizId: string; title: string; createdAt: Date }[];
    topRankedQuizzesPlayed: {
      quizId: string;
      bestScore: number;
      ranking: number | null;
      lastPlayedAt: Date | null;
    }[];
  }
  