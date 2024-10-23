import React from 'react';
import { Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';

interface PrimaryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size: 'small' | 'large' | 'medium';
}

const PrimaryButton = ({ children, size }: PrimaryButtonProps) => {
  const theme = useTheme();

  return (
    <Button
      sx={{
        backgroundImage: theme.palette.button.gradient, // Utilisation du gradient défini dans le thème
        color: theme.palette.text.secondary, // Couleur du texte
        textTransform: 'none', // Supprimer la transformation du texte
        borderRadius: 2, // Ajustez le rayon de bordure selon vos besoins
        padding: '10px 20px', // Ajustez le padding selon vos besoins
        '&:hover': {
          backgroundImage: theme.palette.button.gradient // Conserver le même gradient au survol
        }
      }}
      size={size}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
