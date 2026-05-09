import { Request, Response, NextFunction } from 'express';

export const apiResponse = (req: Request, res: Response, next: NextFunction) => {
  res.success = function <T>(data: T, message?: string, statusCode = 200) {
    return this.status(statusCode).json({
      success: true,
      message,
      data,
    });
  };
  next();
};

declare global {
  namespace Express {
    interface Response {
      success<T>(data: T, message?: string, statusCode?: number): this;
    }
  }
}
