import React, { ReactNode, useEffect, useRef } from 'react';
import { styled, Theme } from '@mui/material/styles';
import { useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import { backgroundGeoGames } from '../../assets/_export';

interface IAuthentificationLayoutProps {
  children: ReactNode;
}

const BackgroundImage = styled(Box)(() => ({
  position: 'absolute',
  top: 0,
  right: 0,
  width: '70%',
  height: '100%',
  backgroundImage: `url(${backgroundGeoGames})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  zIndex: -1
}));

const GlobalContentBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  width: '50%',
  maxWidth: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: theme.palette.background.default,
  overflowY: 'auto',
  [theme.breakpoints.down('md')]: {
    width: '75%'
  },
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    overflowY: 'scroll'
  }
}));

const OnlyContentBox = styled(Box)(() => ({
  height: '100%',
  alignContent: 'center',
  justifyItems: 'center',
  paddingTop: 30,
  paddingInline: '5%'
}));

const PageContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  height: '100%',
  overflowX: 'hidden',
  [theme.breakpoints.down('sm')]: {
    overflowY: 'hidden'
  }
}));

const AuthentificationLayout = ({ children }: IAuthentificationLayoutProps) => {
  const currentLocation = useLocation();
  const globalContentRef = useRef<HTMLDivElement | null>(null);
  const onlyContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (globalContentRef.current) {
      globalContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (onlyContentRef.current) {
      onlyContentRef.current.scrollTop = 0;
    }
  }, [currentLocation.pathname]);
  return (
    <PageContainer>
      <BackgroundImage />
      <GlobalContentBox ref={globalContentRef}>
        <OnlyContentBox ref={onlyContentRef}>{children}</OnlyContentBox>
      </GlobalContentBox>
    </PageContainer>
  );
};

export default AuthentificationLayout;
