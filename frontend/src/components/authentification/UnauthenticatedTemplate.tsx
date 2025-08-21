import React from 'react';
import { Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { geogamesBlue } from '../../theme';
import LogoGeoGames from '../LogoGeoGames';

export const UnauthenticatedTemplate = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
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
        Un problème est survenu, veuillez vous reconnecter
        <RouterLink
          to="/"
          style={{
            color: geogamesBlue
          }}
        >
          Reconnectez-vous ici
        </RouterLink>
      </Box>
    );
  }

  return children as React.ReactElement;
};
