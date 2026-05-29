import { Router } from "express";
import { RegisterSchema, LoginSchema } from "./auth.schemas.js";
import { registerUser, loginUser } from "./auth.service.js";

export const authRoutes = Router();

authRoutes.post("/register", async (req, res) => {
  const parsed = RegisterSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid data", issues: parsed.error.issues });

  const result = await registerUser(parsed.data);
  if (!result.ok) return res.status(400).json({ message: result.message });

  res.json(result);
});

authRoutes.post("/login", async (req, res) => {
  const parsed = LoginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid data", issues: parsed.error.issues });

  const result = await loginUser(parsed.data);
  if (!result.ok) return res.status(401).json({ message: result.message });

  res.json(result);
});
