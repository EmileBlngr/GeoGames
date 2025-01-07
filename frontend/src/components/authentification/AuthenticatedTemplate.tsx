import React from 'react';
import { Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { geogamesBlue } from '../../theme';
import LogoGeoGames from '../LogoGeoGames';

export const AuthenticatedTemplate = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Box
        height="100%"
        display="flex"
        flexDirection="column"
        justifyContent="center"
        fontSize="1.2rem"
        sx={{ textAlign: 'center' }}
      >
        <LogoGeoGames isPrimary />
        Vous devez être connecté pour accéder à cette page.
        <RouterLink
          to="/"
          style={{
            color: geogamesBlue
          }}
        >
          Connectez-vous ici
        </RouterLink>
      </Box>
    );
  }

  return children as React.ReactElement;
};
