import { Request, Response } from "express";
import imagekit from "../config/imageKit.js";

export const uploadMedia = async ( req: Request, res: Response ): Promise<void> => {
  try {
    const file = req.file;

    if (!file) {
      res.status(400).json({
        success: false,
        message: "No file provided for upload",
      });
      return;
    }

    const isAllowed = file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/");
    if (!isAllowed) {
      res.status(415).json({
        success: false,
        message: "Only image and video files are allowed",
      });
      return;
    }

    const safeFileName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");

    const result = await imagekit.upload({
      file: file.buffer,
      fileName: safeFileName,
      folder: "/LMS",
      useUniqueFileName: true,
    });

    const originalUrl =
      result.fileType === "non-image"
        ? result.url.replace("/LMS/", "/tr:orig-true/LMS/")
        : result.url;

    res.json({
      success: true,
      url: originalUrl,
      fileId: result.fileId,
      name: result.name,
      fileType: result.fileType,
      thumbnailUrl: result.thumbnailUrl || result.url,
    });
  } catch (error: unknown) {
    console.error("Media upload error:", error);
    res.status(500).json({
      success: false,
      message: "Upload failed. Please try again.",
    });
  }
};
