import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import uploadRouter from "./routes/uploadRoutes.js";
import courseRouter from "./routes/courseRoutes.js";

const app = express();

const allowedOrigins = [
  "http://localhost:3000", 
  "http://localhost:3001"
];

// Middleware
app.use(cors());
app.use(express.json());

connectDB();

const PORT = process.env.PORT || 8000;

app.get("/", (_req: Request, res: Response) => {
  res.send("Server is Live!");
});

app.use("/api/auth", authRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/courses", courseRouter);

app.use((error: any, _req: Request, res: Response, _next: NextFunction) => {
  console.log(error.message);
  const status = error.statusCode || 500;
  const message = error.message || "Internal Server Error";
  res.status(status).json({message});
})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
