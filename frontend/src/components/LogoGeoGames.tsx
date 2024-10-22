import { Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import React from 'react';

interface LogoGeogamesProps {
  isPrimary: boolean;
  onClick?: () => void;
}

const TextLogo = styled(Button, {
  shouldForwardProp: prop => prop !== 'isPrimary'
})<{ isPrimary: boolean }>(({ theme, isPrimary }) => ({
  fontFamily: 'Dancing Script',
  fontSize: '30px',
  fontWeight: 'bold',
  textAlign: 'center',
  color: isPrimary ? theme.palette.text.primary : theme.palette.text.secondary,
  flex: 1
}));

const LogoGeoGames = ({ isPrimary, onClick }: LogoGeogamesProps) => {
  return (
    <TextLogo isPrimary={isPrimary} onClick={onClick}>
      GeoGames
    </TextLogo>
  );
};

export default LogoGeoGames;
