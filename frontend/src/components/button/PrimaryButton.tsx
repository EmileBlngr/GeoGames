import React from 'react';
import { Button } from '@mui/material';
import { styled } from '@mui/material/styles';

interface PrimaryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size: 'small' | 'large' | 'medium';
  fullWidth?: boolean;
}

const StyledButton = styled(Button)<{ size: 'small' | 'medium' | 'large' }>(({
  theme,
  size
}) => {
  const paddingValues = {
    large: '10px 30px',
    medium: '8px 20px',
    small: '6px 15px'
  };

  const xsPaddingValues = {
    large: '5px 20px',
    medium: '4px 15px',
    small: '3px 10px'
  };

  return {
    backgroundImage: theme.palette.button.gradient,
    color: theme.palette.text.secondary,
    textTransform: 'none',
    borderRadius: 30,
    fontWeight: 'bold',
    boxShadow: theme.shadows[2],
    padding: paddingValues[size],
    [theme.breakpoints.down('xs')]: {
      padding: xsPaddingValues[size]
    },
    '&:hover': {
      backgroundImage: theme.palette.button.gradient
    }
  };
});

const PrimaryButton = ({
  children,
  size,
  fullWidth,
  onClick
}: PrimaryButtonProps) => {
  return (
    <StyledButton size={size} fullWidth={fullWidth} onClick={onClick}>
      {children}
    </StyledButton>
  );
};

export default PrimaryButton;
