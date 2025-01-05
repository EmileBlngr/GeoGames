import { Router, Request, Response, NextFunction } from 'express';
import { AuthentificationController } from '../controllers/AuthentificationController';
import { AuthService } from '../../services/authService';

const router = Router();

const authService = new AuthService();
const authentificationController = new AuthentificationController(authService);

// Defining routes
// router.post('/sign-in', (req, res, next) => {throw new Error("TESTING WHERE MY ERROR MESSAGE GOES IN MY RESPONSE...")});

router.post('/sign-in', (req, res, next) => authentificationController.signIn(req, res, next));

export { router as authRoutes };
