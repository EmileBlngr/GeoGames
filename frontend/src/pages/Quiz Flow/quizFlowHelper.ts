import { QuestionTypeEnum } from '../../types/question';

export const getScoreEarnedOnQuestion = ({
  questionType,
  isTimer,
  timerDuration,
  timeUsed,
  correctAnswerIds,
  selectedAnswerIds
}: {
  questionType: QuestionTypeEnum;
  isTimer: boolean;
  timerDuration?: number;
  timeUsed?: number;
  correctAnswerIds: string[];
  selectedAnswerIds: string[];
}) => {
  let baseScore = 0;

  // Phase 1: Calcul basé sur les réponses
  if (questionType === QuestionTypeEnum.SimpleAnswer) {
    // Réponse simple : tout ou rien
    const isCorrect = correctAnswerIds[0] === selectedAnswerIds[0];
    baseScore = isCorrect ? 5000 : 0;
  } else if (questionType === QuestionTypeEnum.MultipleAnswers) {
    // Réponses multiples : attribuer des points proportionnels
    const correctSet = new Set(correctAnswerIds);
    const guessedSet = new Set(selectedAnswerIds);

    // Calcul des bonnes réponses devinées
    const correctGuesses = [...guessedSet].filter(id => correctSet.has(id));
    const incorrectGuesses = [...guessedSet].filter(id => !correctSet.has(id));

    // Points de base pour les bonnes réponses devinées
    const pointsPerCorrect = 5000 / correctAnswerIds.length; // Score total réparti
    const pointsFromCorrect = correctGuesses.length * pointsPerCorrect;

    // Malus pour les mauvaises réponses (optionnel : ajustable)
    const penaltyPerIncorrect = 1000;
    const penaltyFromIncorrect = incorrectGuesses.length * penaltyPerIncorrect;

    baseScore = Math.max(0, pointsFromCorrect - penaltyFromIncorrect);
  }

  // Phase 2: Ajustement avec le timer
  if (isTimer && timerDuration && timeUsed !== undefined) {
    const timeFactor = Math.max(0, 1 - timeUsed / timerDuration); // Pourcentage de temps restant
    const timerImpact = (baseScore / 2) * timeFactor; // Ajuste la moitié du score
    baseScore = baseScore / 2 + timerImpact;
  }

  return Math.round(baseScore);
};
