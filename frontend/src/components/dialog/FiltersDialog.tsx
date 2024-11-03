import React, { ReactNode, useState } from 'react';
import {
  Box,
  DialogProps,
  Divider,
  styled,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useTheme
} from '@mui/material';
import { useForm } from 'react-hook-form';
import GeoGamesDialog from './GeoGamesDialog';
import ControlledTextField from '../forms/ControlledTextField';
import ControlledSelect from '../forms/ControlledSelect';
import { SelectOption } from '../../types/crosscuttings';
import {
  QuizTagFiltersOptions,
  QuizTypeFiltersOptions
} from '../../utils/filters';
import { SortByOptionsEnum } from '../../types/quiz';

interface FiltersDialogProps extends DialogProps {
  onClose: () => void;
  closeButtonText?: string;
  actions?: ReactNode;
}

const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
  '&.Mui-selected': {
    backgroundImage: theme.palette.button.gradient,
    color: theme.palette.common.white
  },
  '&:not(.Mui-selected)': {
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.primary
  }
}));

const InputLabel = styled(Typography)(({ theme }) => ({
  fontSize: '0.9rem',
  fontWeight: '500',
  color: theme.palette.primary.main
}));

const LabelValue: React.FC<{ label: string }> = ({ label }) => {
  const theme = useTheme();
  return (
    <Box color={theme.palette.primary.main} fontSize="1.2rem" fontWeight="500">
      {label}
    </Box>
  );
};

const FiltersDialog: React.FC<FiltersDialogProps> = ({
  onClose,
  actions,
  ...dialogProps
}) => {
  const { control, watch } = useForm();
  const [quizType, setQuizType] = useState<QuizTypeFiltersOptions>(
    QuizTypeFiltersOptions.All
  );
  const [orderBy, setOrderBy] = useState<SortByOptionsEnum>(
    SortByOptionsEnum.Popularity
  );
  const theme = useTheme();

  const handleChangeQuizType = (
    event: React.MouseEvent<HTMLElement>,
    newValue: QuizTypeFiltersOptions | null
  ) => {
    if (newValue !== null) {
      setQuizType(newValue);
    }
  };

  const handleChangeOrderBy = (
    event: React.MouseEvent<HTMLElement>,
    newValue: SortByOptionsEnum | null
  ) => {
    if (newValue !== null) {
      setOrderBy(newValue);
    }
  };

  const quizTagOptions: SelectOption[] = Object.entries(
    QuizTagFiltersOptions
  ).map(([key, value]) => ({
    value: key,
    label: value as string
  }));

  return (
    <GeoGamesDialog
      actions={actions}
      onClose={onClose}
      open={dialogProps.open}
      title="Recherche avancée"
      PaperProps={{
        sx: {
          width: '700px',
          minHeight: '400px',
          [theme.breakpoints.down('sm')]: {
            width: '100%',
            minHeight: '300px'
          }
        }
      }}
    >
      <ControlledTextField
        type="text"
        size="medium"
        variant="outlined"
        control={control}
        label={<LabelValue label="Créateur du quiz" />}
        placeholder=""
        fieldName="author-search"
        defaultValue=""
        sx={{ mb: 2 }}
      />
      <Divider sx={{ mb: 2 }} />

      <ControlledSelect
        acceptedValues={quizTagOptions}
        size="medium"
        control={control}
        fieldName="tag-search"
        defaultValue={quizTagOptions[0].value}
        label={<LabelValue label="Tag" />}
        sx={{ mb: 2 }}
      />
      <Divider sx={{ mb: 1 }} />

      <Box>
        <InputLabel>Type de quiz</InputLabel>
        <ToggleButtonGroup
          color="secondary"
          value={quizType}
          exclusive
          fullWidth
          onChange={handleChangeQuizType}
          aria-label="quiz-type-filter"
          sx={{ mb: 2 }}
        >
          <StyledToggleButton value={QuizTypeFiltersOptions.All}>
            {QuizTypeFiltersOptions.All}
          </StyledToggleButton>
          <StyledToggleButton value={QuizTypeFiltersOptions.Classic}>
            {QuizTypeFiltersOptions.Classic}
          </StyledToggleButton>
          <StyledToggleButton value={QuizTypeFiltersOptions.Marathon}>
            {QuizTypeFiltersOptions.Marathon}
          </StyledToggleButton>
        </ToggleButtonGroup>
        <Divider sx={{ mb: 1 }} />
      </Box>
      <Box>
        <InputLabel>Trier par</InputLabel>
        <ToggleButtonGroup
          color="secondary"
          value={orderBy}
          exclusive
          fullWidth
          onChange={handleChangeOrderBy}
          aria-label="order-by-quizzes"
          sx={{ mb: 2 }}
        >
          <StyledToggleButton value={SortByOptionsEnum.Popularity}>
            {SortByOptionsEnum.Popularity}
          </StyledToggleButton>
          <StyledToggleButton value={SortByOptionsEnum.Date}>
            {SortByOptionsEnum.Date}
          </StyledToggleButton>
          <StyledToggleButton value={SortByOptionsEnum.Alphabetical}>
            {SortByOptionsEnum.Alphabetical}
          </StyledToggleButton>
        </ToggleButtonGroup>
        <Divider sx={{ mb: 1 }} />
      </Box>
    </GeoGamesDialog>
  );
};

export default FiltersDialog;
