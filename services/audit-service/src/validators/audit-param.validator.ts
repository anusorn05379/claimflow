import { z } from "zod";

export const auditIdParamSchema = z.object({
  id: z.uuid("Invalid audit log id format"),
});

export type AuditIdParamInput = z.infer<typeof auditIdParamSchema>;