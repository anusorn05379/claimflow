import { z } from "zod";

export const claimQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
  status: z
    .enum(["SUBMITTED", "UNDER_REVIEW", "APPROVED", "REJECTED", "PAID"])
    .optional(),
  policyNumber: z.string().min(1).optional(),
});

export type ClaimQueryInput = z.infer<typeof claimQuerySchema>;