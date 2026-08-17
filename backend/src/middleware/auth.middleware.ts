import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authorization = req.headers["authorization"];

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized - no token" });
    }

    const token = authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized - invalid token" });
    }

    const payload: any = jwt.verify(token, process.env.JWT_SECRET!)
    req.userId = payload.userId

    next()
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized - invalid token" })
  }
}