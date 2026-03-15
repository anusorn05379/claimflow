import { z } from "zod";

export const claimIdParamSchema = z.object({
  id: z.uuid("Invalid claim id format"),
});

export type ClaimIdParamInput = z.infer<typeof claimIdParamSchema>;