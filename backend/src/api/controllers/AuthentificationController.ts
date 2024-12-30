import { NextFunction, Request, Response } from 'express';
import { AuthService } from '../../services/authService';

export class AuthentificationController {
  private authService: AuthService;

  constructor(authService: AuthService) {
    this.authService = authService;
  }

  async signIn(req: Request, res: any, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const token = await this.authService.signIn(email, password);
      return res.json({token});
    } catch (error) {
      return(error); // Passer l'erreur à un gestionnaire d'erreurs global
    }
  }
}
