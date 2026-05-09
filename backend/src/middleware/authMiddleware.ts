import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from './errorHandler';
import { User, IUser } from '../models/User.model';

export interface AuthRequest extends Request {
  user?: IUser;
  userId?: string;
}

export const requireAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;

    // Check header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } 
    // Check cookies
    else if (req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      throw new AppError('Not authorized, no token provided', 401);
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };
      const user = await User.findById(decoded.id).select('-__v');

      if (!user || !user.isActive) {
        throw new AppError('Not authorized, user not found or inactive', 401);
      }

      req.user = user;
      req.userId = user._id.toString();
      next();
    } catch (error) {
      throw new AppError('Not authorized, token failed or expired', 401);
    }
  } catch (error) {
    next(error);
  }
};
