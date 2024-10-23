import { styled, Theme } from '@mui/material/styles';
import React, { useEffect, useState } from 'react';
import { Tab, Tabs } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { grey, headerHeight } from '../theme';
import LogoGeoGames from '../components/LogoGeoGames';
import PlayerIcon from '../components/PlayerIcon';

const HeaderBar = styled('div')(({ theme }: { theme: Theme }) => ({
  width: '100%',
  height: headerHeight,
  backgroundColor: theme.palette.background.default,
  border: '1px solid',
  borderColor: grey
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  // Autres styles pour Tabs
  paddingLeft: '3%',
  flex: 2,
  '& .MuiTabs-indicator': {
    backgroundColor: theme.palette.text.primary
  }
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 'normal',
  '&.Mui-selected': {
    color: theme.palette.text.primary,
    fontWeight: 'bold'
  }
}));

const HeaderNavBar = () => {
  const navigate = useNavigate();
  const currentLocation = useLocation(); // Renommé pour éviter le conflit ESLint
  const [tab, setTab] = useState<number | false>(false); // `false` indique aucun onglet sélectionné
  const handleTabChange = (event: React.SyntheticEvent, newTab: number) => {
    setTab(newTab);
  };

  useEffect(() => {
    switch (currentLocation.pathname) {
      case '/conquete-du-monde':
        setTab(0);
        break;
      case '/tous-les-quiz':
        setTab(1);
        break;
      case '/mes-quiz':
        setTab(2);
        break;
      case '/':
        setTab(false);
        break;
      default:
        setTab(false);
        break;
    }
  }, [currentLocation.pathname]);

  useEffect(() => {
    let route: string = '/';
    if (tab === undefined) setTab(0);
    switch (tab) {
      case 0:
        route = '/conquete-du-monde';
        break;
      case 1:
        route = '/tous-les-quiz';
        break;
      case 2:
        route = '/mes-quiz';
        break;
      default:
        route = '/';
        break;
    }
    navigate(route);
  }, [tab]);

  return (
    <HeaderBar
      sx={{ alignItems: 'center', display: 'flex', flexDirection: 'row' }}
    >
      <StyledTabs value={tab} onChange={handleTabChange}>
        <StyledTab label="Conquête du monde" id="about" />
        <StyledTab label="Tous les quiz" id="career" />
        <StyledTab label="Mes quiz" id="projects" />
      </StyledTabs>
      <LogoGeoGames isPrimary onClick={() => setTab(false)} />
      <PlayerIcon playerName="Nateek" />
    </HeaderBar>
  );
};

export default HeaderNavBar;
