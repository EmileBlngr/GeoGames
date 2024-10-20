import { styled, Theme, useTheme } from '@mui/material/styles';
import React, { useEffect, useState } from 'react';
import { Tab, Tabs } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { grey, headerHeight } from '../theme';

const HeaderBar = styled('div')(({ theme }: { theme: Theme }) => ({
  width: '100%',
  height: headerHeight,
  backgroundColor: theme.palette.background.default,
  border: '1px solid',
  borderColor: grey
}));

const HeaderNavBar = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Number>(0);
  const theme = useTheme();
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
    <HeaderBar sx={{ alignContent: 'center' }}>
      <Tabs value={tab} onChange={handleChange}>
        <Tab
          label="Conquête du monde"
          id="about"
          sx={{ fontWeight: tab === 0 ? 'bold' : 'normal' }}
        />
        <Tab
          label="Tous les quiz"
          id="career"
          sx={{
            fontWeight: tab === 1 ? 'bold' : 'normal'
          }}
        />
        <Tab
          label="Mes quiz"
          id="projects"
          sx={{ fontWeight: tab === 2 ? 'bold' : 'normal' }}
        />
        <div>LOGO GEOGAMES</div>
      </Tabs>
    </HeaderBar>
  );
};

export default HeaderNavBar;
