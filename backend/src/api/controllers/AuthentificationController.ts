import { NextFunction, Request, Response } from 'express';
import { AuthService } from '../../services/authService';

export class AuthentificationController {
  private authService: AuthService;

  constructor(authService: AuthService) {
    this.authService = authService;
  }

  async signIn(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const token = await this.authService.signIn(email, password);
      return res.json({token});
    } catch (error) {
      next(error); // Passer l'erreur à un gestionnaire d'erreurs global
    }
  }
}
