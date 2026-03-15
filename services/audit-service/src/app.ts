import express from "express";
import auditRoutes from "./routes/audit.routes";
import cors from "cors";


const app = express();


app.use(
  cors({
    origin: "http://localhost:5173",
  })
);



app.use("/api", auditRoutes);
app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "audit-service" });
});

export default app;