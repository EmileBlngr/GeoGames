import React from 'react';
import { Box, styled, Theme, Typography } from '@mui/material';
import { lightBlue } from '@mui/material/colors';

interface IEmptyMessageProps {
  label: string;
  linkLabel?: string;
  linkAction?: () => void;
}

const EmptyLabel = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.info.main,
  fontWeight: 'bold',
  padding: 3
}));

const HrefLabel = styled(Typography)(() => ({
  color: lightBlue[800],
  padding: 3,
  textDecoration: 'underline',
  '&:hover': {
    cursor: 'pointer',
    color: lightBlue[600]
  }
}));

const EmptyMessage = ({ label, linkLabel, linkAction }: IEmptyMessageProps) => {
  return (
    <Box sx={{ justifyItems: 'center', paddingBlock: 10 }}>
      <EmptyLabel variant="h1">{label}</EmptyLabel>
      <HrefLabel variant="h3" onClick={linkAction}>
        {linkLabel}
      </HrefLabel>
    </Box>
  );
};

export default EmptyMessage;
