import { z } from "zod";

export const updateClaimSchema = z.object({
  policyNumber: z.string().min(1, "policyNumber is required"),
  customerName: z.string().min(1, "customerName is required"),
  incidentDate: z.string().min(1, "incidentDate is required"),
  claimAmount: z.number().positive("claimAmount must be greater than 0"),
  reason: z.string().min(1, "reason is required"),
});

export type UpdateClaimInput = z.infer<typeof updateClaimSchema>;