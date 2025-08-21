import { styled, Theme } from '@mui/material/styles';
import React, { useEffect, useState } from 'react';
import {
  Box,
  Divider,
  Drawer,
  IconButton,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tab,
  Tabs
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import HomeIcon from '@mui/icons-material/Home';
import GlobeIcon from '@mui/icons-material/Public';
import QuizIcon from '@mui/icons-material/Quiz';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { useSelector } from 'react-redux';
import { avatarBackground, grey, headerHeight } from '../theme';
import LogoGeoGames from '../components/LogoGeoGames';
import PlayerIcon from '../components/PlayerIcon';
import { userStore } from '../store/slices/userSlice';
import { logout } from '../store/slices/authentificationSlice';
import { useAppDispatch } from '../store/store';

const HeaderBar = styled('div')(({ theme }: { theme: Theme }) => ({
  width: '100%',
  height: headerHeight,
  backgroundColor: theme.palette.background.default,
  border: '1px solid',
  borderColor: grey
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  paddingLeft: '3%',
  flex: 2,
  '& .MuiTabs-indicator': {
    backgroundColor: theme.palette.text.primary
  },
  [theme.breakpoints.down('sm')]: {
    display: 'none'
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

const StyledBoxDrawer = styled(Box)(({ theme }) => ({
  paddingRight: 50,
  backgroundColor: theme.palette.background.default
}));

const StyledListItemIcon = styled(ListItemIcon)(() => ({
  paddingRight: 20
}));

const HeaderNavBar = () => {
  const navigate = useNavigate();
  const currentLocation = useLocation();
  const { user } = useSelector(userStore);
  const [tab, setTab] = useState<number | false>(() => {
    switch (currentLocation.pathname) {
      case '/conquete-du-monde':
        return 0;
      case '/tous-les-quiz':
        return 1;
      case '/mes-quiz':
        return 2;
      default:
        return false;
    }
  });
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const dispatch = useAppDispatch();

  const handleTabChange = (event: React.SyntheticEvent, newTab: number) => {
    setTab(newTab);
  };

  const toggleDrawer = (open: boolean) => {
    setDrawerOpen(open);
  };

  const handleListItemClick = (newTab: number | false) => {
    setTab(newTab);
    toggleDrawer(false);
  };

  const handleClickPlayerIcon = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    setMenuOpen(false);
    navigate('/');
  };

  const handleProfile = () => {
    setMenuOpen(false);
    navigate(`/profile/${user?.username}`);
  };

  useEffect(() => {
    const pathToTabMap: { [key: string]: number | false } = {
      '/conquete-du-monde': 0,
      '/tous-les-quiz': 1,
      '/mes-quiz': 2,
      '/': false
    };
    setTab(pathToTabMap[currentLocation.pathname] ?? false);
  }, [currentLocation.pathname]);

  useEffect(() => {
    let route: string = '/';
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
      case false:
        route = '/';
        break;
      default:
        break;
    }
    if (tab !== false) {
      navigate(route);
    }
  }, [tab]);

  return (
    <HeaderBar
      sx={{ alignItems: 'center', display: 'flex', flexDirection: 'row' }}
    >
      <Box
        sx={{
          display: {
            xs: 'block',
            sm: 'none'
          },
          flex: 1
        }}
      >
        <IconButton
          edge="start"
          color="inherit"
          aria-label="open drawer"
          onClick={() => toggleDrawer(true)}
          sx={{
            ml: 1
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>
      <Drawer
        anchor="right"
        open={isDrawerOpen}
        onClose={() => toggleDrawer(false)}
      >
        <StyledBoxDrawer>
          <IconButton sx={{ padding: 2 }} onClick={() => toggleDrawer(false)}>
            <CloseIcon />
          </IconButton>

          <Divider sx={{ mb: 2 }} />

          <Box>
            <ListItemButton onClick={() => handleListItemClick(false)}>
              <StyledListItemIcon>
                <HomeIcon sx={{ color: 'primary.main' }} />
              </StyledListItemIcon>
              <ListItemText primary="Accueil" />
            </ListItemButton>

            <ListItemButton onClick={() => handleListItemClick(0)}>
              <StyledListItemIcon>
                <GlobeIcon sx={{ color: 'primary.main' }} />
              </StyledListItemIcon>
              <ListItemText primary="Conquête du monde" />
            </ListItemButton>

            <ListItemButton onClick={() => handleListItemClick(1)}>
              <StyledListItemIcon>
                <QuizIcon sx={{ color: 'primary.main' }} />
              </StyledListItemIcon>
              <ListItemText primary="Tous les quiz" />
            </ListItemButton>

            <ListItemButton onClick={() => handleListItemClick(2)}>
              <StyledListItemIcon>
                <AssignmentIcon sx={{ color: 'primary.main' }} />
              </StyledListItemIcon>
              <ListItemText primary="Mes quiz" />
            </ListItemButton>
          </Box>
        </StyledBoxDrawer>
      </Drawer>
      <StyledTabs
        value={tab !== false ? tab : false}
        onChange={handleTabChange}
      >
        <StyledTab label="Conquête du monde" id="about" />
        <StyledTab label="Tous les quiz" id="career" />
        <StyledTab label="Mes quiz" id="projects" />
      </StyledTabs>
      <LogoGeoGames
        isPrimary
        onClick={() => {
          setTab(false);
          navigate('/home');
        }}
        sx={{ flex: 1 }}
      />
      <PlayerIcon
        playerName={user?.username || ''}
        color={user?.avatarColor || avatarBackground}
        onClick={handleClickPlayerIcon}
      />
      <Menu
        anchorEl={anchorEl}
        open={isMenuOpen}
        onClose={handleCloseMenu}
        MenuListProps={{
          'aria-labelledby': 'basic-button'
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left'
        }}
      >
        <MenuItem onClick={handleProfile}>
          <ListItemIcon sx={{ color: 'primary.main' }}>
            <AccountCircleIcon fontSize="small" />
          </ListItemIcon>
          Mon profil
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemIcon sx={{ color: 'primary.main' }}>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Se déconnecter
        </MenuItem>
      </Menu>
    </HeaderBar>
  );
};

export default HeaderNavBar;
