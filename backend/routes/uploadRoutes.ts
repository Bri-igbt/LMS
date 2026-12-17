import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import upload from "../middleware/multer.js";
import { uploadMedia } from "../controllers/uploadController.js";

const uploadRouter = Router();

uploadRouter.post("/", requireAuth, upload.single("file"), uploadMedia);

export default uploadRouter;