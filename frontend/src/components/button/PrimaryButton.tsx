import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';
import { disabledGrey } from '../../theme';

interface PrimaryButtonProps extends ButtonProps {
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
      opacity: '0.9'
    },
    '&.Mui-disabled': {
      backgroundImage: 'none',
      backgroundColor: disabledGrey,
      boxShadow: 'none'
    }
  };
});

const PrimaryButton = ({
  children,
  size,
  fullWidth,
  onClick,
  ...buttonProps
}: PrimaryButtonProps) => {
  return (
    <StyledButton
      size={size}
      fullWidth={fullWidth}
      onClick={onClick}
      {...buttonProps}
    >
      {children}
    </StyledButton>
  );
};

export default PrimaryButton;
