import { styled } from '@mui/material/styles';
import React from 'react';

const TextLogo = styled('span')<{ isPrimary: boolean }>(
  ({ theme, isPrimary }) => ({
    fontFamily: 'Dancing Script',
    fontSize: '30px',
    fontWeight: 'bold',
    textAlign: 'center',
    color: isPrimary
      ? theme.palette.text.primary
      : theme.palette.text.secondary,
    flex: 1
  })
);

const LogoGeoGames = ({ isPrimary }: { isPrimary: boolean }) => {
  return <TextLogo isPrimary={isPrimary}>GeoGames</TextLogo>;
};

export default LogoGeoGames;
