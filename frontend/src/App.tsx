import { Route, Routes, useLocation } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import {
  CssBaseline,
  GlobalStyles,
  styled,
  ThemeProvider
} from '@mui/material';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store/store';
import Home from './pages/Home';
import geogamesTheme from './theme';
import Layout from './pages/Layout/Layout';
import AuthentificationLayout from './pages/Layout/AuthentificationLayout';
import AllQuizzes from './pages/AllQuizzes';
import MyQuizzes from './pages/MyQuizzes';
import WorldConquest from './pages/World Conquest/WorldConquest';
import GlobalSnackbar from './snackBar/GlobalSnackBar';
import Continent from './pages/World Conquest/Continent';
import Country from './pages/World Conquest/Country';
import QuizFlow from './pages/Quiz Flow/QuizFlow';
import SignIn from './pages/Authentification/SignIn';
import SignUp from './pages/Authentification/SignUp';
import ProfileCreation from './pages/Authentification/ProfileCreation';
import { AuthenticatedTemplate } from './components/authentification/AuthenticatedTemplate';
import { UnauthenticatedTemplate } from './components/authentification/UnauthenticatedTemplate';
import { AuthProvider } from './AuthContext';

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
          return 'Connexion | GeoGames';
        case '/sign-up':
          return 'Inscription | GeoGames';
        case '/home':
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
        <PersistGate loading={null} persistor={persistor}>
          <AuthProvider>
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
                    <UnauthenticatedTemplate>
                      <AuthentificationLayout>
                        <SignIn />
                      </AuthentificationLayout>
                    </UnauthenticatedTemplate>
                  }
                />
                <Route
                  path="/sign-up"
                  element={
                    <UnauthenticatedTemplate>
                      <AuthentificationLayout>
                        <SignUp />
                      </AuthentificationLayout>
                    </UnauthenticatedTemplate>
                  }
                />
                <Route
                  path="/profile-creation"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <ProfileCreation />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
                <Route
                  path="/home"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <Home />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
                <Route
                  path="/conquete-du-monde"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <WorldConquest />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
                <Route
                  path="/conquete-du-monde/:continent"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <Continent />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
                <Route
                  path="/conquete-du-monde/:continent/:country"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <Country />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
                <Route
                  path="/mes-quiz"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <MyQuizzes />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
                <Route
                  path="/tous-les-quiz"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <AllQuizzes />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
                <Route
                  path="/creation-quiz"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <AllQuizzes />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
                <Route
                  path="/deroulement-quiz/:idQuiz"
                  element={
                    <AuthenticatedTemplate>
                      <Layout>
                        <QuizFlow />
                      </Layout>
                    </AuthenticatedTemplate>
                  }
                />
              </Routes>
            </AppContainer>
          </AuthProvider>
        </PersistGate>
      </Provider>
    </ThemeProvider>
  );
}

export default App;
