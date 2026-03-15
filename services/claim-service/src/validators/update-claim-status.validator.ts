import { z } from "zod";

export const updateClaimStatusSchema = z.object({
  status: z.enum([
    "SUBMITTED",
    "UNDER_REVIEW",
    "APPROVED",
    "REJECTED",
    "PAID",
  ]),
});

export type UpdateClaimStatusInput = z.infer<typeof updateClaimStatusSchema>;