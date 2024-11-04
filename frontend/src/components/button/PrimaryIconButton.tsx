import React from 'react';
import { IconButton, IconButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';

interface PrimaryIconButtonProps extends IconButtonProps {
  children: React.ReactNode;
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

const PrimaryIconButton = React.forwardRef<
  HTMLButtonElement,
  PrimaryIconButtonProps
>(({ children, ...props }, ref) => {
  return (
    <StyledIconButton ref={ref} {...props}>
      {children}
    </StyledIconButton>
  );
});

PrimaryIconButton.displayName = 'PrimaryIconButton';
export default PrimaryIconButton;
