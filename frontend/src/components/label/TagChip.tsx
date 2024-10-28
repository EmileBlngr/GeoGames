import React, { JSX } from 'react';
import { Box, Chip } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import ScienceIcon from '@mui/icons-material/Science';
import CultureIcon from '@mui/icons-material/TheaterComedy';
import GavelIcon from '@mui/icons-material/Gavel';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ForestIcon from '@mui/icons-material/Forest';
import PaletteIcon from '@mui/icons-material/Palette';
import ComputerIcon from '@mui/icons-material/Computer';
import HelpIcon from '@mui/icons-material/Help';
import { quizTagColorMap } from '../../types/crosscuttings';
import { QuizTagEnum } from '../../types/quiz';

interface ITagChipProps {
  tag: QuizTagEnum;
}

// eslint-disable-next-line no-unused-vars
const quizTagIconMap: { [key in QuizTagEnum]: JSX.Element } = {
  [QuizTagEnum.Geography]: <PublicIcon />,
  [QuizTagEnum.History]: <HistoryEduIcon />,
  [QuizTagEnum.Science]: <ScienceIcon />,
  [QuizTagEnum.Culture]: <CultureIcon />,
  [QuizTagEnum.Politics]: <GavelIcon />,
  [QuizTagEnum.Economy]: <AttachMoneyIcon />,
  [QuizTagEnum.Environment]: <ForestIcon />,
  [QuizTagEnum.Arts]: <PaletteIcon />,
  [QuizTagEnum.Technology]: <ComputerIcon />,
  [QuizTagEnum.Other]: <HelpIcon />
};

const TagChip = ({ tag }: ITagChipProps) => {
  return (
    <Box>
      <Chip
        label={tag}
        color="secondary"
        variant="outlined"
        icon={quizTagIconMap[tag]}
        sx={{ backgroundColor: quizTagColorMap[tag] }}
        size="small"
      />
    </Box>
  );
};
export default TagChip;
