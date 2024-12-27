import { Box, Checkbox, Radio, styled, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { IPossibleAnswer, QuestionTypeEnum } from '../../types/question';

const BoxAnswer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  paddingBlock: 20,
  minHeight: 100
}));

const BoxAnswerCard = styled(Box, {
  shouldForwardProp: prop =>
    !['isCorrect', 'isGuessed', 'isGuessPhase'].includes(prop as string)
})<{
  isCorrect: boolean;
  isGuessed: boolean;
  isGuessPhase: boolean;
}>(({ theme, isCorrect, isGuessed, isGuessPhase }) => {
  let backgroundColor = 'none';
  let backgroundImage = 'transparent';
  let borderColor = theme.palette.primary.main;
  let borderWidth = 1;
  if (isGuessPhase && isGuessed)
    backgroundImage = theme.palette.card.gradient || 'transparent';

  if (!isGuessed && isCorrect && !isGuessPhase) {
    // Good answer but not guessed
    backgroundColor = theme.palette.error.main;
    borderColor = theme.palette.success.main;
    borderWidth = 4;
  } else if (isGuessed && !isCorrect && !isGuessPhase) {
    // Bad answer and guessed
    backgroundColor = theme.palette.error.main;
  } else if (isGuessed && isCorrect && !isGuessPhase) {
    // Good answer guessed
    backgroundColor = theme.palette.success.main;
  }

  return {
    position: 'relative',
    justifyItems: 'center',
    alignContent: 'center',
    marginTop: 2,
    padding: 5,
    width: 'calc(40% - 10px)',
    height: 80,
    borderRadius: 10,
    boxShadow: theme.shadows[1],
    backgroundImage: backgroundImage,
    backgroundColor,
    border: `${borderWidth}px solid ${borderColor}`,
    opacity: 1,
    cursor: 'pointer',
    transition: 'opacity 0.3s ease',
    '&:hover': {
      opacity: 1
    }
  };
});

const StyledCheckbox = styled(Checkbox)(({ theme }) => ({
  position: 'absolute',
  top: 5,
  right: 5,
  color: theme.palette.grey[500],
  '&.Mui-checked': {
    color: theme.palette.secondary.main
  }
}));

const StyledRadio = styled(Radio)(({ theme }) => ({
  position: 'absolute',
  top: 5,
  right: 5,
  color: theme.palette.grey[500],
  width: '20px',
  height: '20px',
  '&.Mui-checked': {
    color: theme.palette.secondary.main
  },
  [theme.breakpoints.down('sm')]: {
    transform: 'scale(0.8)'
  }
}));

const SingleOrMultipleAnswers = ({
  classicQuestions,
  currentQuestionNumber,
  questionType,
  rightAnswerIds,
  onAnswerSelect
}: {
  classicQuestions: any[];
  currentQuestionNumber: number;
  questionType: QuestionTypeEnum;
  rightAnswerIds: string[];
  // eslint-disable-next-line no-unused-vars
  onAnswerSelect: (answerIds: string[]) => void;
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Set<string>>(
    new Set()
  );

  const handleAnswerClick = (idAnswer: string) => {
    if (questionType === QuestionTypeEnum.SimpleAnswer) {
      // Single Answer
      const newSelection = new Set<string>([idAnswer]);
      setSelectedAnswers(newSelection);
      onAnswerSelect(Array.from(newSelection));
    } else if (questionType === QuestionTypeEnum.MultipleAnswers) {
      // Multiple Answers
      const newSelection = new Set(selectedAnswers);
      if (newSelection.has(idAnswer)) {
        newSelection.delete(idAnswer);
      } else {
        newSelection.add(idAnswer);
      }
      setSelectedAnswers(newSelection);
      onAnswerSelect(Array.from(newSelection));
    }
  };
  useEffect(() => {
    setSelectedAnswers(new Set<string>([]));
  }, [currentQuestionNumber]);

  const possibleAnswers =
    classicQuestions[currentQuestionNumber - 1]?.possibleAnswers || [];

  return (
    <BoxAnswer>
      <Box
        display="flex"
        justifyContent="center"
        flexWrap="wrap"
        gap={3}
        width="100%"
      >
        {possibleAnswers.map((answer: IPossibleAnswer) => {
          const isGuessed = selectedAnswers.has(answer.idAnswer);
          const isCorrect = rightAnswerIds.includes(answer.idAnswer);
          const isGuessPhase = rightAnswerIds.length === 0;
          return (
            <BoxAnswerCard
              key={answer.idAnswer}
              isCorrect={isCorrect}
              isGuessed={isGuessed}
              isGuessPhase={isGuessPhase}
              onClick={() =>
                isGuessPhase ? handleAnswerClick(answer.idAnswer) : null
              }
            >
              {questionType === QuestionTypeEnum.SimpleAnswer ? (
                <StyledRadio
                  checked={isGuessed}
                  onChange={() => handleAnswerClick(answer.idAnswer)}
                />
              ) : (
                <StyledCheckbox
                  checked={isGuessed}
                  onChange={() => handleAnswerClick(answer.idAnswer)}
                />
              )}
              <Typography
                variant="h3"
                color={isGuessed ? 'secondary' : 'black'}
                fontWeight="bold"
              >
                {answer.answer || '<Vide>'}
              </Typography>
            </BoxAnswerCard>
          );
        })}
      </Box>
    </BoxAnswer>
  );
};

export default SingleOrMultipleAnswers;
