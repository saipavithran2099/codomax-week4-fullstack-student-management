import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createStudentRouter } from "./routes/studentRoutes.js";
import { mysqlStudentRepository } from "./repositories/studentRepository.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDistPath = path.resolve(__dirname, "../../client/dist");

/**
 * Builds the Full Stack Express application.
 */
export function createApp(repository = mysqlStudentRepository, options = {}) {
  const app = express();
  const serveClient =
    options.serveClient ??
    (process.env.SERVE_CLIENT === "true" && fs.existsSync(path.join(clientDistPath, "index.html")));

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || "*",
    })
  );
  app.use(express.json());

  app.get("/api/health", async (_req, res) => {
    try {
      await repository.ping();
      return res.status(200).json({
        success: true,
        status: "healthy",
        database: repository.mode === "memory" ? "connected (preview-memory)" : "connected (mysql)",
        storageMode: repository.mode || "mysql",
      });
    } catch (error) {
      return res.status(503).json({
        success: false,
        status: "degraded",
        database: "disconnected",
        error: error.message,
      });
    }
  });

  app.use("/api/students", createStudentRouter(repository));

  if (serveClient) {
    app.use(express.static(clientDistPath));
    app.get(/^\/(?!api).*/, (_req, res) => {
      res.sendFile(path.join(clientDistPath, "index.html"));
    });
  } else {
    app.get("/", (_req, res) => {
      res.status(200).json({
        success: true,
        service: "Codomax Week 4 — Full Stack Student Management API",
        endpoints: {
          health: "GET /api/health",
          students: "GET/POST /api/students",
          studentById: "GET/PUT/DELETE /api/students/:id",
        },
      });
    });
  }

  app.use("/api", (_req, res) => {
    res.status(404).json({
      success: false,
      message: "API route not found.",
    });
  });

  app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
      return res.status(400).json({
        success: false,
        message: "Malformed JSON payload in request body.",
      });
    }
    console.error("Unhandled server error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  });

  return app;
}
