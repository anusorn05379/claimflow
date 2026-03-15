import { Router } from "express";
import {
  getAuditLogByIdHandler,
  getAuditLogsHandler,
} from "../controllers/audit.controller";

const router = Router();

router.get("/audit-logs", getAuditLogsHandler);
router.get("/audit-logs/:id", getAuditLogByIdHandler);

export default router;