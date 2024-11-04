import React from 'react';
import {
  Box,
  styled,
  TablePagination,
  TablePaginationProps
} from '@mui/material';
import { disabledGrey } from '../theme';

const PaginationContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  width: '100%',
  padding: '10px 0',
  [theme.breakpoints.up('md')]: {
    position: 'fixed',
    bottom: 0,
    right: 0,
    width: 'auto',
    marginRight: 200
  }
}));

const StyledPagination = styled(TablePagination)(({ theme }) => ({
  [theme.breakpoints.down('xs')]: {
    width: '100%'
  },
  '& .MuiToolbar-root': {
    backgroundImage: theme.palette.card.gradient,
    borderRadius: 10,
    [theme.breakpoints.down('sm')]: {
      paddingRight: '8  !important'
    },
    [theme.breakpoints.down('xs')]: {
      fontSize: '0.7rem',
      paddingRight: '20px  !important'
    }
  },
  '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
    color: theme.palette.common.white,
    [theme.breakpoints.down('xs')]: {
      fontSize: '0.7rem'
    }
  },

  '& .MuiTablePagination-selectIcon': {
    color: theme.palette.common.white
  },

  '& .MuiTablePagination-actions .MuiButtonBase-root': {
    color: theme.palette.common.white,
    '&.Mui-disabled': {
      color: disabledGrey
    },
    [theme.breakpoints.down('xs')]: {
      width: 5
    }
  },
  '& .MuiInputBase-input, & .MuiSelect-select, & .MuiTablePagination-input': {
    color: theme.palette.common.white,
    [theme.breakpoints.down('xs')]: {
      fontSize: '0.7rem',
      paddingInline: 1
    }
  },
  '&.MuiTablePagination-root': {
    overflow: 'hidden !important'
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
