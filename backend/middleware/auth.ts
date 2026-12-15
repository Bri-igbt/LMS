import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: "student" | "instructor" | "admin"
  }
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const token = req.cookies?.token;

  if(!token) {
    res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  };

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "fallback secret"
    ) as {
      id: string;
      role: "student" | "instructor" | "admin";
    };

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid or expired session token"
    })
  };
};