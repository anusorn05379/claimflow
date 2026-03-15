import { z } from "zod";

export const auditQuerySchema = z.object({
  page: z.coerce.number().default(1),
  pageSize: z.coerce.number().default(10),
  eventType: z.string().optional(),
  claimId: z.string().optional(),
});

export type AuditQueryInput = z.infer<typeof auditQuerySchema>;