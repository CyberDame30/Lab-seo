import { Router } from "express";
import multer from "multer";
import path from "path";
import { requireAuth } from "../auth/auth.middleware";

export const uploadsRoutes = Router();

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

uploadsRoutes.post(
  "/image",
  requireAuth,
  upload.single("image"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    res.json({
      imageUrl: `http://localhost:4000/uploads/${req.file.filename}`
    });
  }
);