import React, { ReactNode, useEffect, useRef } from 'react';
import { styled, Theme } from '@mui/material/styles';
import { useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import HeaderNavBar from '../../layout/HeaderNavBar';
import { backgroundGeoGames } from '../../assets/_export';
import NavIndicator from '../../layout/NavIndicator';
import {
  shouldExcludeNavBar,
  shouldExcludeNavIndicator
} from '../../utils/navigation';

interface ILayoutProps {
  children: ReactNode;
}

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

const Layout = ({ children }: ILayoutProps) => {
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
      {!shouldExcludeNavBar(currentLocation.pathname) && <HeaderNavBar />}
      <GlobalContentBox ref={globalContentRef}>
        {!shouldExcludeNavIndicator(currentLocation.pathname) && (
          <NavIndicator />
        )}
        <OnlyContentBox ref={onlyContentRef}>{children}</OnlyContentBox>
      </GlobalContentBox>
    </PageContainer>
  );
};

export default Layout;
