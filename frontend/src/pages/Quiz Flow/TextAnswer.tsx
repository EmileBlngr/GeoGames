import { Box, styled, TextField, Theme, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { areStringsEqual } from '../../utils/format';

const BoxAnswer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  paddingBlock: 15,
  minHeight: 100,
  justifyContent: 'center',
  flexWrap: 'wrap',
  gap: 10,
  width: '100%'
}));

const CustomInputLabel = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.secondary.main,
  fontWeight: 'bold',
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.9rem'
  }
}));

const AnswerInput = styled(TextField)(({ theme }: { theme: Theme }) => ({
  backgroundColor: theme.palette.secondary.main,
  borderRadius: 10,
  marginTop: 5
}));

const BoxAnswerCard = styled(Box, {
  shouldForwardProp: prop =>
    !['isCorrect', 'isGuessPhase'].includes(prop as string)
})<{
  isCorrect: boolean;
  isGuessPhase: boolean;
}>(({ theme, isCorrect, isGuessPhase }) => {
  let backgroundColor = 'none';
  let backgroundImage = 'transparent';
  if (isGuessPhase)
    backgroundImage = theme.palette.card.gradient || 'transparent';

  if (isCorrect && !isGuessPhase) {
    // Good answer
    backgroundColor = theme.palette.success.main;
  } else if (!isCorrect && !isGuessPhase) {
    // Bad answer
    backgroundColor = theme.palette.error.main;
  }
  return {
    position: 'relative',
    paddingInline: 25,
    paddingBlock: 13,
    width: '100%',
    height: 100,
    borderRadius: 10,
    boxShadow: theme.shadows[1],
    backgroundImage: backgroundImage,
    backgroundColor,
    border: `1px solid ${theme.palette.primary.main}`,
    opacity: 1,
    cursor: 'pointer',
    transition: 'opacity 0.3s ease',
    '&:hover': {
      opacity: 1
    }
  };
});

const TextAnswer = ({
  currentQuestionNumber,
  rightAnswer,
  onAnswerWritten
}: {
  currentQuestionNumber: number;
  rightAnswer: string;
  // eslint-disable-next-line no-unused-vars
  onAnswerWritten: (answer: string) => void;
}) => {
  const [writtenAnswer, setWrittenAnswer] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setWrittenAnswer(newValue);
    onAnswerWritten(newValue);
  };
  useEffect(() => {
    setWrittenAnswer('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentQuestionNumber]);

  const isGuessPhase = !rightAnswer || rightAnswer === '';
  const isCorrect =
    !!rightAnswer && areStringsEqual(rightAnswer, writtenAnswer);
  return (
    <BoxAnswer>
      <BoxAnswerCard isGuessPhase={isGuessPhase} isCorrect={isCorrect}>
        <CustomInputLabel variant="h3">
          Votre réponse (insensible à la casse)
        </CustomInputLabel>
        <AnswerInput
          inputRef={inputRef}
          value={writtenAnswer}
          onChange={handleInputChange}
          variant="outlined"
          placeholder="Écrivez votre réponse ici"
          fullWidth
          size="small"
          disabled={!isGuessPhase}
        />
      </BoxAnswerCard>
      {!isGuessPhase && (
        <BoxAnswerCard isGuessPhase={isGuessPhase} isCorrect>
          <CustomInputLabel variant="h3">Bonne réponse</CustomInputLabel>
          <AnswerInput
            value={rightAnswer}
            variant="outlined"
            fullWidth
            size="small"
            disabled={!isGuessPhase}
          />
        </BoxAnswerCard>
      )}
    </BoxAnswer>
  );
};

export default TextAnswer;
