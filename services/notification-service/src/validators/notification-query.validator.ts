import { z } from "zod";

export const notificationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
  eventType: z.string().min(1).optional(),
  claimId: z.string().min(1).optional(),
  isRead: z
    .enum(["true", "false"])
    .transform((v: string) => v === "true")
    .optional(),
});

export type NotificationQueryInput = z.infer<typeof notificationQuerySchema>;