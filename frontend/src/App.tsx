import { Route, Routes, useLocation } from 'react-router-dom';
import React, { useEffect } from 'react';
import { CssBaseline, styled, ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import store from './store/store';
import Accueil from './pages/Accueil';
import geogamesTheme from './theme';
import Screen from './pages/Screen';
import AllQuizzes from './pages/AllQuizzes';
import MyQuizzes from './pages/MyQuizzes';

import ConqueteDuMonde from './pages/ConqueteDuMonde';
import GlobalSnackbar from './snackBar/GlobalSnackBar';

const AppContainer = styled('div')(() => ({
  height: '100%'
}));

function App() {
  const location = useLocation();

  useEffect(() => {
    const getRouteName = (path: string) => {
      switch (path) {
        case '/':
          return 'Accueil | GeoGames';
        case '/conquete-du-monde':
          return 'Conquête du monde | GeoGames';
        case '/mes-quiz':
          return 'Mes quiz | GeoGames';
        case '/tous-les-quiz':
          return 'Tous les quiz | GeoGames';
        default:
          return 'GeoGames';
      }
    };
    const routeName = getRouteName(location.pathname);
    document.title = routeName;
  }, [location]);

  return (
    <ThemeProvider theme={geogamesTheme}>
      <Provider store={store}>
        <CssBaseline />
        <GlobalSnackbar />
        <AppContainer>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/icon?family=Material+Icons"
          />
          <Routes>
            <Route
              path="/"
              element={
                <Screen>
                  <Accueil />
                </Screen>
              }
            />
            <Route
              path="/conquete-du-monde"
              element={
                <Screen>
                  <ConqueteDuMonde />
                </Screen>
              }
            />
            <Route
              path="/mes-quiz"
              element={
                <Screen>
                  <MyQuizzes />
                </Screen>
              }
            />
            <Route
              path="/tous-les-quiz"
              element={
                <Screen>
                  <AllQuizzes />
                </Screen>
              }
            />
            <Route
              path="/creation-quiz"
              element={
                <Screen>
                  <AllQuizzes />
                </Screen>
              }
            />
          </Routes>
        </AppContainer>
      </Provider>
    </ThemeProvider>
  );
}

export default App;
