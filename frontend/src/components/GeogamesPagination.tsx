import React from 'react';
import {
  Box,
  styled,
  TablePagination,
  TablePaginationProps
} from '@mui/material';
import { disabledGrey } from '../theme';

const PaginationContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'flex-end',
  width: '100%',
  padding: '10px 0'
}));

const StyledPagination = styled(TablePagination)(({ theme }) => ({
  '& .MuiToolbar-root': {
    backgroundImage: theme.palette.card.gradient,
    borderRadius: 10
  },
  '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
    color: theme.palette.common.white
  },

  '& .MuiTablePagination-selectIcon': {
    color: theme.palette.common.white
  },

  '& .MuiTablePagination-actions .MuiButtonBase-root': {
    color: theme.palette.common.white,
    '&.Mui-disabled': {
      color: disabledGrey
    }
  },
  '& .MuiInputBase-input, & .MuiSelect-select, & .MuiTablePagination-input': {
    color: theme.palette.common.white
  }
}));
const GeoGamesPagination: React.FC<TablePaginationProps> = props => {
  return (
    <PaginationContainer>
      <StyledPagination {...props} rowsPerPageOptions={[12, 20, 40, 60, 80]} />
    </PaginationContainer>
  );
};

export default GeoGamesPagination;
