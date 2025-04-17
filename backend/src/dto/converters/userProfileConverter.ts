import { IUserProfileDTO } from '../dtos/IUserProfileDTO';
import { IUser } from '../../models/user/User';

export const convertToUserProfileDto = (user: IUser): IUserProfileDTO => {
  const quizzesPlayed = user.quizzesPlayed || [];
  const quizzesCreated = user.quizzesCreated || [];

  const distinctQuizIds = new Set(quizzesPlayed.map(q => q.quizId));
  
  const topRanked = [...quizzesPlayed]
    .sort((a, b) => (b.ranking ?? 0) - (a.ranking ?? 0))
    .slice(0, 3)
    .map(q => ({
      quizId: q.quizId,
      quizName: q.quizName,
      bestScore: q.bestScore,
      ranking: q.ranking,
      lastPlayedAt: q.lastPlayedAt,
    }));

  // Exemple simplifié pour countriesMastered (à adapter si tu as plus d’infos ailleurs)
  const countriesMastered = quizzesPlayed.filter(q => q.bestScore >= 80).length;

  return {
    username: user.username,
    country: user.country ?? '',
    registrationDate: user.createdAt,
    avatarColor: user.avatarColor,
    quizzesPlayedCount: quizzesPlayed.reduce((acc, q) => acc + q.playCount, 0),
    distinctQuizzesPlayed: distinctQuizIds.size,
    quizzesCreatedCount: quizzesCreated.length,
    countriesMastered,
    quizzesCreated: quizzesCreated.map(q => ({
      quizId: q.quizId,
      quizName: q.title,
      createdAt: q.createdAt
    })),
    topRankedQuizzesPlayed: topRanked
  };
};
