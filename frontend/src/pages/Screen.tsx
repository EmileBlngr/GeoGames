import React, { ReactNode } from 'react';
import { styled, Theme } from '@mui/material/styles';
import HeaderNavBar from '../layout/HeaderNavBar';
import { backgroundGeoGames } from '../assets/_export';

interface ScreenProps {
  children: ReactNode;
  route?: string;
}
const BackgroundImage = styled('div')(() => ({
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

const GlobalContentBox = styled('div')(({ theme }: { theme: Theme }) => ({
  width: '75%',
  maxWidth: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'row',
  margin: 'auto',
  backgroundColor: theme.palette.background.default,
  overflowY: 'auto'
}));

const PageContainer = styled('div')(() => ({
  height: '100%',
  overflowX: 'hidden'
}));

const Screen = ({ children, route }: ScreenProps) => {
  return (
    <PageContainer>
      <BackgroundImage />
      <HeaderNavBar />
      <GlobalContentBox>
        <div className="onlyContentContainer">{children}</div>
      </GlobalContentBox>
    </PageContainer>
  );
};

export default Screen;
