import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import claimRoutes from "./routes/claim.routes";

const app = express();
const swaggerDocument = YAML.load("./src/docs/swagger.yaml");

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.use("/api", claimRoutes);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "claim-service" });
});

export default app;