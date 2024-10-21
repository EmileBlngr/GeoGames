import { styled, Theme } from '@mui/material/styles';
import React, { useEffect, useState } from 'react';
import { Tab, Tabs } from '@mui/material';
import { useNavigate } from 'react-router-dom';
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
  const [tab, setTab] = useState<Number>(0);
  const handleChange = (event: React.SyntheticEvent, newTab: number) => {
    setTab(newTab);
  };

  useEffect(() => {
    let route: string = '/';

    if (tab === undefined) setTab(0);
    switch (tab) {
      case 0:
        route = '/';
        break;
      case 1:
        route = '/';
        // route = '/conquete-du-monde';
        break;
      case 2:
        route = '/';
        // route = '/tous-les-quiz';
        break;
      case 3:
        route = '/';
        // route = '/mes-quiz';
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
      <StyledTabs value={tab} onChange={handleChange}>
        <StyledTab label="Conquête du monde" id="about" />
        <StyledTab label="Tous les quiz" id="career" sx={{}} />
        <StyledTab label="Mes quiz" id="projects" />
      </StyledTabs>
      <LogoGeoGames isPrimary />
      <PlayerIcon playerName="Nateek" />
    </HeaderBar>
  );
};

export default HeaderNavBar;
