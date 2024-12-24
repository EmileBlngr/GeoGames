import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';
import { darkBlue, disabledGrey, grey } from '../../theme';

interface SecondaryButtonProps extends ButtonProps {
  children: React.ReactNode;
  size: 'small' | 'medium' | 'large';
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
    backgroundColor: theme.palette.button.secondary,
    color: darkBlue,
    borderRadius: 15,
    fontWeight: 'bold',
    boxShadow: theme.shadows[2],
    padding: paddingValues[size],
    [theme.breakpoints.down('xs')]: {
      padding: xsPaddingValues[size]
    },
    '&:hover': {
      backgroundColor: grey
    },
    '&.Mui-disabled': {
      backgroundImage: 'none',
      backgroundColor: disabledGrey,
      boxShadow: 'none'
    }
  };
});

const SecondaryButton = ({
  children,
  size = 'medium',
  fullWidth,
  onClick,
  ...buttonProps
}: SecondaryButtonProps) => {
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

export default SecondaryButton;
