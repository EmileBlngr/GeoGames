import { Router, Request, Response, NextFunction } from 'express';
import { AuthentificationController } from '../controllers/AuthentificationController';
import { AuthService } from '../../services/authService';

const router = Router();

// Création des instances des services et du contrôleur
const authService = new AuthService();
const authentificationController = new AuthentificationController(authService);

// Définition des routes
router.post('/sign-in', (req, res, next) => {throw new Error("TESTING WHERE MY ERROR MESSAGE GOES IN MY RESPONSE...")}
);

// router.post('/sign-in', (req, res, next) => authentificationController.signIn(req, res, next));

export { router as authRoutes };
