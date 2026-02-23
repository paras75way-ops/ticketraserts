import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

export const authMiddleware = (
  req: Request & {
    user?: { userId: string; role: string };
  },
  res: Response,
  next: NextFunction
) => {
  try {
    
 

     
    const token =req.cookies.token;


    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      role: string;
    };

    req.user = decoded;

    next();
  } catch (err) {
    console.log("err", err);
    return res.status(401).json({ message: 'Invalid token' });
  }
};