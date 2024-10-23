import React from 'react';
import { Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';

interface PrimaryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size: 'small' | 'large' | 'medium';
  fullWidth?: boolean;
}

const PrimaryButton = ({ children, size, fullWidth }: PrimaryButtonProps) => {
  const theme = useTheme();

  return (
    <Button
      sx={{
        backgroundImage: theme.palette.button.gradient,
        color: theme.palette.text.secondary,
        textTransform: 'none',
        borderRadius: 2,
        padding: '10px 20px',
        boxShadow: theme.shadows[2],
        '&:hover': {
          backgroundImage: theme.palette.button.gradient
        }
      }}
      size={size}
      fullWidth={fullWidth}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
