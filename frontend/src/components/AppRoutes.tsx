import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AuthentificationLayout from '../pages/Layout/AuthentificationLayout';
import { UnauthenticatedTemplate } from './authentification/UnauthenticatedTemplate';
import SignIn from '../pages/Authentification/SignIn';
import SignUp from '../pages/Authentification/SignUp';
import { AuthenticatedTemplate } from './authentification/AuthenticatedTemplate';
import Layout from '../pages/Layout/Layout';
import ProfileCreation from '../pages/Profile/ProfileCreation';
import Home from '../pages/Home';
import WorldConquest from '../pages/World Conquest/WorldConquest';
import Continent from '../pages/World Conquest/Continent';
import Country from '../pages/World Conquest/Country';
import MyQuizzes from '../pages/MyQuizzes';
import AllQuizzes from '../pages/AllQuizzes';
import QuizFlow from '../pages/Quiz Flow/QuizFlow';
import Profile from '../pages/Profile/Profile';
import ProfileEdit from '../pages/Profile/ProfileEdit';

export const AppRoutes = () => (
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
          <AuthentificationLayout>
            <ProfileCreation />
          </AuthentificationLayout>
        </AuthenticatedTemplate>
      }
    />
    <Route
      path="/edit-profile"
      element={
        <AuthenticatedTemplate>
          <AuthentificationLayout>
            <ProfileEdit />
          </AuthentificationLayout>
        </AuthenticatedTemplate>
      }
    />
    <Route
      path="/profile/:username"
      element={
        <AuthenticatedTemplate>
          <Layout>
            <Profile />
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
);
