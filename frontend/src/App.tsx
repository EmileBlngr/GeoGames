import { Route, Routes, useLocation } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import {
  CssBaseline,
  GlobalStyles,
  styled,
  ThemeProvider
} from '@mui/material';
import { Provider } from 'react-redux';
import store from './store/store';
import Home from './pages/Home';
import geogamesTheme from './theme';
import Screen from './pages/Screen';
import AllQuizzes from './pages/AllQuizzes';
import MyQuizzes from './pages/MyQuizzes';
import WorldConquest from './pages/World Conquest/WorldConquest';
import GlobalSnackbar from './snackBar/GlobalSnackBar';
import Continent from './pages/World Conquest/Continent';
import Country from './pages/World Conquest/Country';
import QuizFlow from './pages/Quiz Flow/QuizFlow';
import SignIn from './pages/Authentification/SignIn';
import SignUp from './pages/Authentification/SignUp';

const AppContainer = styled('div')(() => ({
  height: '100%'
}));

function ScrollbarStyles() {
  const [scrollbarWidth, setScrollbarWidth] = useState('15px');

  useEffect(() => {
    const handleResize = () => {
      const newWidth =
        window.innerWidth < geogamesTheme.breakpoints.values.sm
          ? '6px'
          : '15px';
      setScrollbarWidth(newWidth);
    };

    handleResize(); // Set initial width
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [geogamesTheme.breakpoints.values.sm]);

  return (
    <GlobalStyles
      styles={{
        '*::-webkit-scrollbar': {
          width: scrollbarWidth,
          height: '8px'
        },
        '*::-webkit-scrollbar-track': {
          backgroundImage: geogamesTheme.palette.card.gradient
        },
        '*::-webkit-scrollbar-thumb': {
          backgroundImage: geogamesTheme.palette.button.gradient,
          opacity: 0.1,
          borderRadius: '10px'
        },
        '*::-webkit-scrollbar-thumb:hover': {
          cursor: 'grab',
          backgroundColor: geogamesTheme.palette.secondary.main
        }
      }}
    />
  );
}

function App() {
  const location = useLocation();

  useEffect(() => {
    const getRouteName = (path: string) => {
      if (path.startsWith('/conquete-du-monde')) {
        return 'Conquête du monde | GeoGames';
      }
      switch (path) {
        case '/':
          return 'Accueil | GeoGames';
        case '/mes-quiz':
          return 'Mes quiz | GeoGames';
        case '/tous-les-quiz':
          return 'Tous les quiz | GeoGames';
        case '/creation-quiz':
          return 'Création quiz | GeoGames';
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
        <ScrollbarStyles />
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
                  <SignIn />
                </Screen>
              }
            />
            <Route
              path="/sign-up"
              element={
                <Screen>
                  <SignUp />
                </Screen>
              }
            />
            <Route
              path="/home"
              element={
                <Screen>
                  <Home />
                </Screen>
              }
            />
            <Route
              path="/conquete-du-monde"
              element={
                <Screen>
                  <WorldConquest />
                </Screen>
              }
            />
            <Route
              path="/conquete-du-monde/:continent"
              element={
                <Screen>
                  <Continent />
                </Screen>
              }
            />
            <Route
              path="/conquete-du-monde/:continent/:country"
              element={
                <Screen>
                  <Country />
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
            <Route
              path="/deroulement-quiz/:idQuiz"
              element={
                <Screen>
                  <QuizFlow />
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
