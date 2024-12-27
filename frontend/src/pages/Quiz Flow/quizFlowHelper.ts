import { QuestionTypeEnum } from '../../types/question';

export interface ITimerVerification {
  isTimer: boolean;
  timerDuration?: number;
  timeUsed?: number;
}

export interface IAnswerVerification {
  questionType: QuestionTypeEnum;
  correctAnswerIds: string[];
  selectedAnswerIds: string[];
  textAnswer: string;
  rightTextAnswer: string;
}

export const isRightAnswerGuessed = (
  answerInfo: IAnswerVerification
): boolean => {
  const {
    questionType,
    correctAnswerIds,
    selectedAnswerIds,
    textAnswer,
    rightTextAnswer
  } = answerInfo;

  switch (questionType) {
    case QuestionTypeEnum.SimpleAnswer:
      // Check if there is exactly one correct answer and the selected answer matches it
      return (
        correctAnswerIds.length === 1 &&
        selectedAnswerIds.length === 1 &&
        correctAnswerIds[0] === selectedAnswerIds[0]
      );

    case QuestionTypeEnum.MultipleAnswers:
      // Check if all selected answers match the correct answers exactly
      if (correctAnswerIds.length !== selectedAnswerIds.length) {
        return false;
      }
      return correctAnswerIds.every(answer =>
        selectedAnswerIds.includes(answer)
      );

    case QuestionTypeEnum.TextAnswer: {
      // Check if the text input matches the correct answer (case-insensitive and trimmed)
      const normalizedRightText = rightTextAnswer.trim().toLowerCase();
      const normalizedUserText = textAnswer.trim().toLowerCase();
      return normalizedRightText === normalizedUserText;
    }

    default:
      // Return false if the question type is unknown
      return false;
  }
};

export const getScoreEarnedOnQuestion = (
  timerInfo: ITimerVerification,
  answerInfo: IAnswerVerification
) => {
  const { isTimer, timerDuration, timeUsed } = timerInfo;
  const {
    questionType,
    correctAnswerIds,
    selectedAnswerIds,
    textAnswer,
    rightTextAnswer
  } = answerInfo;

  let baseScore = 0;

  // Phase 1: Score calculation based on answers
  if (questionType === QuestionTypeEnum.SimpleAnswer) {
    // Simple answer: all or nothing
    const isCorrect = correctAnswerIds[0] === selectedAnswerIds[0];
    baseScore = isCorrect ? 5000 : 0;
  } else if (questionType === QuestionTypeEnum.MultipleAnswers) {
    // Multiple answers: assign proportional points
    const correctSet = new Set(correctAnswerIds);
    const guessedSet = new Set(selectedAnswerIds);

    // Calculate correct and incorrect guesses
    const correctGuesses = [...guessedSet].filter(id => correctSet.has(id));
    const incorrectGuesses = [...guessedSet].filter(id => !correctSet.has(id));

    // Base points for correct guesses
    const pointsPerCorrect = 5000 / correctAnswerIds.length; // Total score distributed
    const pointsFromCorrect = correctGuesses.length * pointsPerCorrect;

    // Penalty for incorrect guesses (optional: adjustable)
    const penaltyPerIncorrect = 1000;
    const penaltyFromIncorrect = incorrectGuesses.length * penaltyPerIncorrect;

    baseScore = Math.max(0, pointsFromCorrect - penaltyFromIncorrect);
  } else if (questionType === QuestionTypeEnum.TextAnswer) {
    // Text answer: all or nothing
    const isCorrect =
      rightTextAnswer.toLowerCase() === textAnswer.toLowerCase(); // Case insensitive
    baseScore = isCorrect ? 5000 : 0;
  }

  // Phase 2: Timer adjustment
  if (isTimer && timerDuration && timeUsed !== undefined) {
    const timeFactor = Math.max(0, 1 - timeUsed / timerDuration); // Percentage of time remaining
    const timerImpact = (baseScore / 2) * timeFactor; // Adjust half of the score
    baseScore = baseScore / 2 + timerImpact;
  }

  return Math.round(baseScore);
};
