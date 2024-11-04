import React, { useState } from 'react';
import {
  Box,
  DialogProps,
  Divider,
  Stack,
  styled,
  Switch,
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
import { IFiltersQuiz, OrderEnum, SortByOptionsEnum } from '../../types/quiz';
import { grey } from '../../theme';
import PrimaryButton from '../button/PrimaryButton';

interface FiltersDialogProps extends DialogProps {
  onClose: () => void;
  closeButtonText?: string;
  // eslint-disable-next-line no-unused-vars
  onApplyFilters: (filters: IFiltersQuiz) => void;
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

const StyledSwitch = styled(Switch)(({ theme }) => ({
  '& .MuiSwitch-switchBase.Mui-checked': {
    color: theme.palette.info.main
  },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
    backgroundImage: theme.palette.button.gradient
  },
  '& .MuiSwitch-switchBase': {
    color: grey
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
  onApplyFilters,
  ...dialogProps
}) => {
  const { control, watch, getValues } = useForm();
  const [quizType, setQuizType] = useState<QuizTypeFiltersOptions>(
    QuizTypeFiltersOptions.All
  );
  const [sortBy, setSortBy] = useState<SortByOptionsEnum>(
    SortByOptionsEnum.Popularity
  );
  const [order, setOrder] = useState<OrderEnum>(OrderEnum.Ascending);
  const theme = useTheme();

  const handleChangeQuizType = (
    event: React.MouseEvent<HTMLElement>,
    newValue: QuizTypeFiltersOptions | null
  ) => {
    if (newValue !== null) {
      setQuizType(newValue);
    }
  };

  const handleChangeSortBy = (
    event: React.MouseEvent<HTMLElement>,
    newValue: SortByOptionsEnum | null
  ) => {
    if (newValue !== null) {
      setSortBy(newValue);
    }
  };

  const handleToggleOrder = (event: React.ChangeEvent<HTMLInputElement>) => {
    setOrder(event.target.checked ? OrderEnum.Descending : OrderEnum.Ascending);
  };

  const quizTagOptions: SelectOption[] = Object.entries(
    QuizTagFiltersOptions
  ).map(([key, value]) => ({
    value: key,
    label: value as string
  }));

  const handleApplyFilters = () => {
    const values = getValues();
    const filters: IFiltersQuiz = {
      title: '',
      author: watch('author-search') || '',
      quizType: quizType === QuizTypeFiltersOptions.All ? undefined : quizType,
      quizTag: values['tag-search'] || undefined,
      sortBy: sortBy,
      order: order
    };

    onApplyFilters(filters);
    onClose();
  };

  return (
    <GeoGamesDialog
      actions={
        <PrimaryButton size="large" fullWidth onClick={handleApplyFilters}>
          <Typography variant="button">Appliquer les filtres</Typography>
        </PrimaryButton>
      }
      onClose={onClose}
      open={dialogProps.open}
      title="Recherche avancée"
      PaperProps={{
        sx: {
          width: '700px',
          minHeight: '400px',
          [theme.breakpoints.down('sm')]: {
            width: '95%',
            minHeight: '300px',
            margin: 0,
            padding: 0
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
          value={sortBy}
          exclusive
          fullWidth
          onChange={handleChangeSortBy}
          aria-label="sort-by-quizzes"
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
      <Box>
        <InputLabel>Ordre</InputLabel>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center', justifyContent: 'center', mb: 2 }}
        >
          <Typography>{OrderEnum.Ascending}</Typography>
          <StyledSwitch
            checked={order === OrderEnum.Descending}
            onChange={handleToggleOrder}
            inputProps={{ 'aria-label': 'sortBy' }}
            color="primary"
          />
          <Typography>{OrderEnum.Descending}</Typography>
        </Stack>
        <Divider />
      </Box>
    </GeoGamesDialog>
  );
};

export default FiltersDialog;
