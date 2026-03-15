import { Request, Response } from "express";
import { getAuditLogById, getAuditLogs } from "../services/audit.service";
import { auditQuerySchema } from "../validators/audit-query.validator";
import { auditIdParamSchema } from "../validators/audit-param.validator";

export async function getAuditLogsHandler(req: Request, res: Response) {
  try {
    const parsed = auditQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid query params",
        details: parsed.error.flatten(),
      });
    }

    const result = await getAuditLogs(parsed.data);

    res.status(200).json(result);
  } catch (error) {
    console.error("GET AUDIT LOGS ERROR:", error);
    res.status(500).json({ error: "Failed to fetch audit logs" });
  }
}

export async function getAuditLogByIdHandler(req: Request, res: Response) {
  try {
    const parsed = auditIdParamSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid audit log id",
        details: parsed.error.flatten(),
      });
    }

    const log = await getAuditLogById(parsed.data.id);

    if (!log) {
      return res.status(404).json({ error: "Audit log not found" });
    }

    res.status(200).json(log);
  } catch (error) {
    console.error("GET AUDIT LOG BY ID ERROR:", error);
    res.status(500).json({ error: "Failed to fetch audit log" });
  }
}