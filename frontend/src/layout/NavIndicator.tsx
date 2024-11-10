import React from 'react';
import { Box, styled } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { darkgray, grey, navIndicatorHeight } from '../theme';

const NavigationBox = styled(Box)(() => ({
  paddingBlock: navIndicatorHeight / 2,
  paddingLeft: '2%',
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
    formattedPath = segments
      .map(segment => pathNamesMap[segment] || capitalizeFirstLetter(segment))
      .join(' > ');
  }
  formattedPath += ' > ';
  return formattedPath;
};

const NavIndicator = () => {
  const currentLocation = useLocation();

  return (
    <NavigationBox>
      <NavigationPath>{formatPath(currentLocation.pathname)}</NavigationPath>
    </NavigationBox>
  );
};
export default NavIndicator;
