import express from "express";
import cors from "cors";

import { env } from "./config/env.js";
import { apiRouter } from "./routes/index.js";
import cookieParser from "cookie-parser";
export const app = express();

// CORS configuration
app.use(
  cors({
    origin: env.frontendUrl,
    credentials: true,
  })
);

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "React Context Tutorial API",
  });
});

// API routes
app.use("/api/v1", apiRouter);

// Handle unknown endpoints
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
    code: "NOT_FOUND",
  });
});