import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getMe, login, logout, register } from "../controllers/authController.js";

const authRouter = Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.get("/me", requireAuth, getMe);

export default authRouter;