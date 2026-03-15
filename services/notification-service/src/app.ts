import express from "express";
import cors from "cors";
import notificationRoutes from "./routes/notification.routes";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());
app.use("/api", notificationRoutes);

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "notification-service" });
});

export default app;