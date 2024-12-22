import React, { ReactNode } from 'react';
import { styled, Theme } from '@mui/material/styles';
import { useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import HeaderNavBar from '../layout/HeaderNavBar';
import { backgroundGeoGames } from '../assets/_export';
import NavIndicator from '../layout/NavIndicator';

interface IScreenProps {
  children: ReactNode;
}

const pagesWithoutNavIndicator = [
  '/',
  '/mes-quiz',
  '/tous-les-quiz',
  '/conquete-du-monde'
];

const BackgroundImage = styled(Box)(() => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundImage: `url(${backgroundGeoGames})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  zIndex: -1
}));

const GlobalContentBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  width: '75%',
  maxWidth: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  margin: 'auto',
  backgroundColor: theme.palette.background.default,
  overflowY: 'auto',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    overflowY: 'scroll'
  }
}));

const OnlyContentBox = styled(Box)(() => ({
  height: '100%',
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

const Screen = ({ children }: IScreenProps) => {
  const currentLocation = useLocation();
  return (
    <PageContainer>
      <BackgroundImage />
      <HeaderNavBar />
      <GlobalContentBox>
        {!pagesWithoutNavIndicator.includes(currentLocation.pathname) && (
          <NavIndicator />
        )}
        <OnlyContentBox>{children}</OnlyContentBox>
      </GlobalContentBox>
    </PageContainer>
  );
};

export default Screen;
