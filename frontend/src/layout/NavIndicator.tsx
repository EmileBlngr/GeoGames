/* eslint-disable prettier/prettier */
import React from 'react';
import { Box, styled } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { darkgray, grey, navIndicatorHeight } from '../theme';
import BackArrowButton from '../components/button/BackArrowButton';

const NavigationBox = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBlock: navIndicatorHeight / 2,
  paddingInline: '2%',
  alignContent: 'center',
  borderBottom: '1px solid',
  borderColor: grey
}));

const NavigationPath = styled('span')(() => ({
  fontSize: '0.8rem',
  color: darkgray,
  fontWeight: 'normal'
}));

const pathNamesMap: { [key: string]: string } = {
  '': 'Accueil',
  'mes-quiz': 'Mes quiz',
  'tous-les-quiz': 'Tous les quiz',
  'conquete-du-monde': 'Conquête du Monde',
  'creation-quiz': 'Créer quiz',
  'profile': 'Profil',
  'informations-generales': 'Informations générales'
};

const capitalizeFirstLetter = (string: string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

const formatPath = (path: string) => {
  const segments: string[] = path.split('/').filter(Boolean);
  let formattedPath: string;
  if (!segments.length) formattedPath = 'Accueil';
  else {
    formattedPath = decodeURIComponent(
      segments
        .map(segment => pathNamesMap[segment] || capitalizeFirstLetter(segment))
        .join(' > ')
    );
  }

  formattedPath += ' > ';
  return formattedPath;
};

const NavIndicator = () => {
  const currentLocation = useLocation();
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <NavigationBox>
      <NavigationPath>{formatPath(currentLocation.pathname)}</NavigationPath>
      <BackArrowButton onClick={handleBackClick} />
    </NavigationBox>
  );
};
export default NavIndicator;
