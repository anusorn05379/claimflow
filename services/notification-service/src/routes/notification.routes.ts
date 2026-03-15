import { Router } from "express";
import {
  getNotificationByIdHandler,
  getNotificationLogsHandler,
  markNotificationAsReadHandler,
} from "../controllers/notification.controller";

const router = Router();

router.get("/notifications", getNotificationLogsHandler);
router.get("/notifications/:id", getNotificationByIdHandler);
router.patch("/notifications/:id/read", markNotificationAsReadHandler);

export default router;