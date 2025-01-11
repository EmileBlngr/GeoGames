import { Express, Router, Request, Response } from 'express';
import { UserService } from '../../services/userService';
import authMiddleware from '../../config/middlewares/authMiddleware';
import { AuthenticatedRequest } from '../../models/AuthenticatedRequest';

const userRouter = Router();
const userService = new UserService();

userRouter.post('/complete-profile', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const { avatarColor, country } = req.body;
  const userId = req.user?.id;
  try {
    const { user } = await userService.completeProfile(userId, avatarColor, country);
    res.status(201).json({ user });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default userRouter;

