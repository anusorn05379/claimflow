import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "workflow-service",
    reviewThreshold: Number(process.env.WORKFLOW_REVIEW_THRESHOLD || 5000),
  });
});

export default app;
