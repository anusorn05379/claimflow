import { Router } from "express";
import {
  createClaimHandler,
  deleteClaimHandler,
  getClaimByIdHandler,
  getClaimsHandler,
  updateClaimHandler,
  updateClaimStatusHandler,
} from "../controllers/claim.controller";

const router = Router();

router.post("/claims", createClaimHandler);
router.get("/claims", getClaimsHandler);
router.get("/claims/:id", getClaimByIdHandler);
router.patch("/claims/:id", updateClaimHandler);
router.patch("/claims/:id/status", updateClaimStatusHandler);
router.delete("/claims/:id", deleteClaimHandler);

export default router;