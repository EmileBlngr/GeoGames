import React from 'react';
import { Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { darkBlue, grey } from '../../theme';

interface PrimaryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size: 'small' | 'large' | 'medium';
  fullWidth?: boolean;
}

const SecondaryButton = ({ children, size, fullWidth }: PrimaryButtonProps) => {
  const theme = useTheme();

  return (
    <Button
      sx={{
        backgroundColor: theme.palette.button.secondary,
        color: darkBlue,
        borderRadius: 2,
        padding: '10px 30px',
        fontWeight: 'bold',
        boxShadow: theme.shadows[2],
        '&:hover': {
          backgroundColor: grey
        }
      }}
      size={size}
      fullWidth={fullWidth}
    >
      {children}
    </Button>
  );
};

export default SecondaryButton;
