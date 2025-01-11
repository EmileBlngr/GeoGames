import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JwtPayload } from 'jsonwebtoken';
import { AuthenticatedRequest } from '../../models/AuthenticatedRequest';

const JWT_SECRET = '93ae6fe6-3f9d-40e8-b7a1-f20529ab6bb7';

const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  // Checks if the token is in the Authorization Header
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    res.status(401).json({ error: 'Veuillez vous connecter' });
    return;
  }

  try {
    // Checks if the token is valid
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    req.user = decoded; // Add the decoded user to the request to access it in the controller
    next(); // Continue the request process
  } catch (error) {
    res.status(401).json({ error: 'Token invalide' });
  }
};

export default authMiddleware;
