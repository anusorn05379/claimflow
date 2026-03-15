import { Request, Response } from "express";
import {
  getNotificationById,
  getNotificationLogs,
  markNotificationAsRead,
} from "../services/notification.service";
import { notificationQuerySchema } from "../validators/notification-query.validator";

export async function getNotificationLogsHandler(req: Request, res: Response) {
  try {
    const parsed = notificationQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid query params",
        details: parsed.error.flatten(),
      });
    }

    const result = await getNotificationLogs(parsed.data);
    res.status(200).json(result);
  } catch (error) {
    console.error("GET NOTIFICATION LOGS ERROR:", error);
    res.status(500).json({ error: "Failed to fetch notification logs" });
  }
}

export async function getNotificationByIdHandler(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const notification = await getNotificationById(id);

    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }

    res.status(200).json(notification);
  } catch (error) {
    console.error("GET NOTIFICATION BY ID ERROR:", error);
    res.status(500).json({ error: "Failed to fetch notification" });
  }
}

export async function markNotificationAsReadHandler(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const existing = await getNotificationById(id);

    if (!existing) {
      return res.status(404).json({ error: "Notification not found" });
    }

    const updated = await markNotificationAsRead(id);
    res.status(200).json(updated);
  } catch (error) {
    console.error("MARK NOTIFICATION AS READ ERROR:", error);
    res.status(500).json({ error: "Failed to update notification" });
  }
}