import { Box, Radio, styled, Typography } from '@mui/material';
import React, { useState } from 'react';
import { IPossibleAnswer } from '../../types/question';

const BoxAnswer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  paddingBlock: 20,
  minHeight: 100
}));

const BoxAnswerCard = styled(Box, {
  shouldForwardProp: prop => prop !== 'isSelected'
})<{ isSelected: boolean }>(({ theme, isSelected }) => ({
  position: 'relative',
  justifyItems: 'center',
  alignContent: 'center',
  marginTop: 2,
  padding: 5,
  width: 'calc(40% - 10px)',
  height: 80,
  borderRadius: 10,
  boxShadow: theme.shadows[1],
  backgroundImage: isSelected ? theme.palette.card.gradient : 'none',
  border: '1px solid',
  opacity: isSelected ? 1 : 0.8,
  cursor: 'pointer',
  transition: 'opacity 0.3s ease',
  '&:hover': {
    opacity: 1
  }
}));

const StyledRadio = styled(Radio)(({ theme }) => ({
  position: 'absolute',
  top: 5,
  right: 5,
  color: theme.palette.grey[500],
  '&.Mui-checked': {
    color: theme.palette.secondary.main
  }
}));
const PossibleAnswers = ({
  classicQuestions,
  currentQuestionNumber,
  onAnswerSelect
}: {
  classicQuestions: any[];
  currentQuestionNumber: number;
  // eslint-disable-next-line no-unused-vars
  onAnswerSelect: (answerIndex: string) => void;
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const handleAnswerClick = (idAnswer: string) => {
    setSelectedAnswer(idAnswer);
    onAnswerSelect(idAnswer);
  };

  const possibleAnswers =
    classicQuestions[currentQuestionNumber]?.possibleAnswers || [];

  return (
    <BoxAnswer>
      <Box
        display="flex"
        justifyContent="center"
        flexWrap="wrap"
        gap={3}
        width="100%"
      >
        {possibleAnswers.map((answer: IPossibleAnswer) => (
          <BoxAnswerCard
            key={answer.idAnswer}
            isSelected={selectedAnswer === answer.idAnswer}
            onClick={() => handleAnswerClick(answer.idAnswer)}
          >
            <StyledRadio
              checked={selectedAnswer === answer.idAnswer}
              onChange={() => handleAnswerClick(answer.idAnswer)}
            />
            <Typography
              variant="h3"
              color={selectedAnswer === answer.idAnswer ? 'secondary' : 'black'}
              fontWeight="bold"
            >
              {answer.answer || '<Vide>'}
            </Typography>
          </BoxAnswerCard>
        ))}
      </Box>
    </BoxAnswer>
  );
};

export default PossibleAnswers;
