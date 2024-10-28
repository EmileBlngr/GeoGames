import React, { JSX } from 'react';
import { Box, Chip } from '@mui/material';
import QuizIcon from '@mui/icons-material/Quiz';
import GestureIcon from '@mui/icons-material/Gesture';
import { QuizTypeEnum } from '../../types/quiz';

interface ITagChipProps {
  quizType: QuizTypeEnum;
}

// eslint-disable-next-line no-unused-vars
const quizTypeIconMap: { [key in QuizTypeEnum]: JSX.Element } = {
  [QuizTypeEnum.Classic]: <QuizIcon />,
  [QuizTypeEnum.Marathon]: <GestureIcon />
};

// eslint-disable-next-line no-unused-vars
export const quizTypeColorMap: { [key in QuizTypeEnum]: string } = {
  [QuizTypeEnum.Classic]: 'rgba(76, 175, 80, 0.7)',
  [QuizTypeEnum.Marathon]: 'rgba(255, 193, 7, 0.7)'
};
const QuizTypeChip = ({ quizType }: ITagChipProps) => {
  return (
    <Box>
      <Chip
        label={quizType}
        color="secondary"
        variant="outlined"
        icon={quizTypeIconMap[quizType]}
        sx={{ backgroundColor: quizTypeColorMap[quizType] }}
        size="small"
      />
    </Box>
  );
};
export default QuizTypeChip;
