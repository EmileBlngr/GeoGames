import React from 'react';
import { Box } from '@mui/material';
import { Navigate, Link as RouterLink, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../../AuthContext';
import { geogamesBlue } from '../../theme';
import LogoGeoGames from '../LogoGeoGames';
import { userStore } from '../../store/slices/userSlice';

export const AuthenticatedTemplate = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const { isAuthenticated } = useAuth();
  const { user } = useSelector(userStore);
  const location = useLocation();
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
  if (user && !user.username && location.pathname !== '/edit-profile') {
    console.log(user);
    return <Navigate to="/edit-profile" replace />;
  }
  return children as React.ReactElement;
};
