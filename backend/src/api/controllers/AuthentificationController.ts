import { Express, Router, Request, Response } from 'express';
import { AuthService } from '../../services/authService';

const authRouter = Router();
const authService = new AuthService();

authRouter.post('/sign-up', async (req: Request, res: Response) => {
  const { username, email, password } = req.body;
  try {
    const { token, user } = await authService.signUp(username, email, password);
    res.status(201).json({ token, user });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

authRouter.post('/sign-in', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const { token, user } = await authService.signIn(email, password);
    res.json({ token, user });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

authRouter.post('/google-login', async (req: Request, res: Response) => {
  const { googleToken } = req.body;
  try {
    const { token, user, isSignUp } = await authService.loginGoogle(googleToken);
    res.status(201).json({ token, user, isSignUp });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default authRouter;

