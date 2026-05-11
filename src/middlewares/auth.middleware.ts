// Importing packages
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { HttpStatusCode } from 'axios';

// Importing constants
import httpStatusConstant from '../constants/http-message.constant';
import responseMessageConstant from '../constants/response-message.constant';

/**
 * @description Middleware to verify JWT token from cookies and attach userId/email to res.locals
 */
const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      res.status(HttpStatusCode.Unauthorized).json({
        status: httpStatusConstant.UNAUTHORIZED,
        code: HttpStatusCode.Unauthorized,
        message: responseMessageConstant.TOKEN_MISSING
      });
      return;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
      email: string;
    };

    res.locals.authUserId = decoded.userId;
    res.locals.authEmail = decoded.email;

    next();
  } catch (err: any) {
    res.status(HttpStatusCode.Unauthorized).json({
      status: httpStatusConstant.UNAUTHORIZED,
      code: HttpStatusCode.Unauthorized,
      message: responseMessageConstant.SESSION_EXPIRED
    });
  }
};

export default authMiddleware;
