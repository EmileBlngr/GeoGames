import { Box, styled, TextField, Theme, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { areStringsEqual } from '../../utils/format';

const BoxAnswer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  paddingBlock: 20,
  minHeight: 100
}));

const AnswerInput = styled(TextField)(({ theme }: { theme: Theme }) => ({
  backgroundColor: theme.palette.secondary.main,
  borderRadius: 10,
  marginTop: 10,
  [theme.breakpoints.down('sm')]: {}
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
    marginTop: 2,
    paddingInline: 25,
    paddingBlock: 10,
    width: '100%',
    height: 120,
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
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setWrittenAnswer(newValue);
    onAnswerWritten(newValue);
  };
  useEffect(() => {
    setWrittenAnswer('');
  }, [currentQuestionNumber]);

  const isGuessPhase = !rightAnswer || rightAnswer === '';
  const isCorrect =
    !!rightAnswer && areStringsEqual(rightAnswer, writtenAnswer);
  return (
    <BoxAnswer>
      <Box
        display="flex"
        justifyContent="center"
        flexWrap="wrap"
        gap={3}
        width="100%"
      >
        <BoxAnswerCard isGuessPhase={isGuessPhase} isCorrect={isCorrect}>
          <Typography variant="h3" color="secondary" fontWeight="bold">
            Votre réponse (insensible à la casse)
          </Typography>
          <AnswerInput
            value={writtenAnswer}
            onChange={handleInputChange}
            variant="outlined"
            placeholder="Écrivez votre réponse ici"
            fullWidth
            disabled={!isGuessPhase}
          />
        </BoxAnswerCard>
        {!isGuessPhase && (
          <BoxAnswerCard isGuessPhase={isGuessPhase} isCorrect>
            <Typography variant="h3" color="secondary" fontWeight="bold">
              Bonne réponse
            </Typography>
            <AnswerInput
              value={rightAnswer}
              variant="outlined"
              fullWidth
              disabled={!isGuessPhase}
            />
          </BoxAnswerCard>
        )}
      </Box>
    </BoxAnswer>
  );
};

export default TextAnswer;
