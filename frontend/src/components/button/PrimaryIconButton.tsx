import React from 'react';
import { IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';

interface PrimaryIconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size: 'small' | 'large' | 'medium';
}

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  backgroundImage: theme.palette.button.gradient,
  color: theme.palette.primary.contrastText,
  borderRadius: 5,
  flex: 1,
  padding: theme.spacing(1.5),
  '&:hover': {
    opacity: '0.9'
  }
}));

const PrimaryIconButton = ({
  children,
  size,
  onClick
}: PrimaryIconButtonProps) => {
  return (
    <StyledIconButton
      color="primary"
      aria-label="search-quiz"
      size={size}
      onClick={onClick}
    >
      {children}
    </StyledIconButton>
  );
};

export default PrimaryIconButton;
