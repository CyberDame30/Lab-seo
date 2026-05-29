import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";

import { env } from "./lib/env.js";
import { authRoutes } from "./auth/auth.routes.js";
import { auctionsRoutes } from "./auctions/auctions.routes.js";
import { uploadsRoutes } from "./uploads/uploads.routes.js";

export function createApp() {
  const app = express();

  app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin"
    }
  })
);

  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true
    })
  );

  app.use(express.json());
  app.use(morgan("dev"));

  app.use(
    "/uploads",
    express.static(path.resolve(process.cwd(), "uploads"))
  );

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/auctions", auctionsRoutes);
  app.use("/api/uploads", uploadsRoutes);

  app.use((err: any, _req: any, res: any, _next: any) => {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  });

  return app;
}