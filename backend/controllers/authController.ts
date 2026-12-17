import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, IUser } from "../models/User.js";
import { AuthRequest } from "../middleware/auth.js";

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set");
  return secret;
};

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
};

const sendTokenResponse = (
  user: Pick<IUser, "_id" | "name" | "email" | "role">,
  statusCode: number,
  res: Response
) => {
  const token = jwt.sign(
    { id: user._id.toString(), role: user.role },
    getJwtSecret(),
    { expiresIn: "7d" }
  );

  res.cookie("token", token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(statusCode).json({
    success: true,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

// TO REGISTER A USER
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      res.status(400).json({ message: "Please provide all required fields" });
      return;
    }

    if (password.length < 8) {
      res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      res.status(409).json({ message: "Email already in use" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: role === "instructor" ? "instructor" : "student",
    });

    sendTokenResponse(user, 201, res);
  } catch (error: unknown) {
    // Two simultaneous signups can both pass the check above
    if ((error as { code?: number }).code === 11000) {
      res.status(409).json({ message: "Email already in use" });
      return;
    }
    console.error("register error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// TO LOGIN USER
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body ?? {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email ||
      !password
    ) {
      res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
      return;
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    sendTokenResponse(user, 200, res);
  } catch (error: unknown) {
    console.error("login error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// TO LOGOUT CURRENT USER
export const logout = async (_req: Request, res: Response): Promise<void> => {
  res.clearCookie("token", cookieOptions);
  res.json({
    success: true,
    message: "Logged out successfully",
  });
};

// TO GET CURRENT USER
export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
      return;
    }

    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
      return;
    }

    res.json({ success: true, user });

  } catch (error: unknown) {
    console.error("getMe error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
