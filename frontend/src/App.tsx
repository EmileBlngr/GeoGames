import { Route, Routes, useLocation } from 'react-router-dom';
import React, { useEffect } from 'react';
import './App.css';
import { ThemeProvider } from '@mui/material';
import geogamesTheme from './theme';
import Screen from './pages/Screen';
// const NavigationTabs = ({onLanguageChange}: NavigationTabsProps) => {
function App() {
  const location = useLocation();

  useEffect(() => {
    const getRouteName = (path: string) => {
      switch (path) {
        case '/':
          return 'GeoGames - Accueil';
        default:
          return 'GeoGames';
      }
    };
    const routeName = getRouteName(location.pathname);
    document.title = routeName;
  }, [location]);

  return (
    <ThemeProvider theme={geogamesTheme}>
      <div className="AppContainer">
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
        />
        <Routes>
          <Route
            path="/"
            element={
              <Screen route="home">
                <div>t</div>
              </Screen>
            }
          />
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;
