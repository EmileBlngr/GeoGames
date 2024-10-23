import React from 'react';
import { Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { darkBlue, grey } from '../../theme';

interface PrimaryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size: 'small' | 'large' | 'medium';
}

const SecondaryButton = ({ children, size }: PrimaryButtonProps) => {
  const theme = useTheme();

  return (
    <Button
      sx={{
        backgroundColor: theme.palette.button.secondary, // Utilisation du gradient défini dans le thème
        color: darkBlue, // Couleur du texte
        borderRadius: 2, // Ajustez le rayon de bordure selon vos besoins
        padding: '10px 30px', // Ajustez le padding selon vos besoins
        fontWeight: 'bold',
        '&:hover': {
          backgroundColor: grey // Conserver le même gradient au survol
        }
      }}
      size={size}
    >
      {children}
    </Button>
  );
};

export default SecondaryButton;
