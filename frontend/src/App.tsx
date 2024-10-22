import { Route, Routes, useLocation } from 'react-router-dom';
import React, { useEffect } from 'react';
import { CssBaseline, styled, ThemeProvider } from '@mui/material';
import Accueil from './pages/Accueil';
import geogamesTheme from './theme';
import Screen from './pages/Screen';

const AppContainer = styled('div')(() => ({
  height: '100%'
}));

function App() {
  const location = useLocation();

  useEffect(() => {
    const getRouteName = (path: string) => {
      switch (path) {
        case '/':
          return 'GeoGames - Accueil';
        case '/conquete-du-monde':
          return 'GeoGames - Conquête du monde';
        case '/mes-quiz':
          return 'GeoGames - Mes quiz';
        case '/tous-les-quiz':
          return 'GeoGames - Tous les quiz';
        default:
          return 'GeoGames';
      }
    };
    const routeName = getRouteName(location.pathname);
    document.title = routeName;
  }, [location]);

  return (
    <ThemeProvider theme={geogamesTheme}>
      <CssBaseline />
      <AppContainer>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
        />
        <Routes>
          <Route
            path="/"
            element={
              <Screen route="accueil">
                <Accueil />
              </Screen>
            }
          />
          <Route
            path="/conquete-du-monde"
            element={
              <Screen route="conquete-du-monde">
                <Accueil />
              </Screen>
            }
          />
          <Route
            path="/mes-quiz"
            element={<Screen route="mes-quiz">yyyy</Screen>}
          />
          <Route
            path="/tous-les-quiz"
            element={
              <Screen route="mes-quiz">
                <Accueil />
              </Screen>
            }
          />
        </Routes>
      </AppContainer>
    </ThemeProvider>
  );
}

export default App;
