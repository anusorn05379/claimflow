import { Request, Response } from "express";
import {
  createClaim,
  deleteClaim,
  getClaimById,
  getClaims,
  updateClaim,
  updateClaimStatus,
} from "../services/claim.service";
import { createClaimSchema } from "../validators/claim.validator";
import { claimQuerySchema } from "../validators/claim-query.validator";
import { claimIdParamSchema } from "../validators/claim-param.validator";
import { updateClaimStatusSchema } from "../validators/update-claim-status.validator";
import { updateClaimSchema } from "../validators/update-claim.validator";

export async function createClaimHandler(req: Request, res: Response) {
  try {
    const parsed = createClaimSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Validation failed",
        details: parsed.error.flatten(),
      });
    }

    const claim = await createClaim(parsed.data);
    res.status(201).json(claim);
  } catch (error) {
    console.error("CREATE CLAIM ERROR:", error);
    res.status(500).json({ error: "Failed to create claim" });
  }
}

export async function getClaimsHandler(req: Request, res: Response) {
  try {
    const parsed = claimQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid query params",
        details: parsed.error.flatten(),
      });
    }

    const result = await getClaims(parsed.data);
    res.status(200).json(result);
  } catch (error) {
    console.error("GET CLAIMS ERROR:", error);
    res.status(500).json({ error: "Failed to fetch claims" });
  }
}

export async function getClaimByIdHandler(req: Request, res: Response) {
  try {
    const parsed = claimIdParamSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid claim id",
        details: parsed.error.flatten(),
      });
    }

    const claim = await getClaimById(parsed.data.id);

    if (!claim) {
      return res.status(404).json({ error: "Claim not found" });
    }

    res.status(200).json(claim);
  } catch (error) {
    console.error("GET CLAIM BY ID ERROR:", error);
    res.status(500).json({ error: "Failed to fetch claim" });
  }
}

export async function updateClaimStatusHandler(req: Request, res: Response) {
  try {
    const paramParsed = claimIdParamSchema.safeParse(req.params);

    if (!paramParsed.success) {
      return res.status(400).json({
        error: "Invalid claim id",
        details: paramParsed.error.flatten(),
      });
    }

    const bodyParsed = updateClaimStatusSchema.safeParse(req.body);

    if (!bodyParsed.success) {
      return res.status(400).json({
        error: "Invalid request body",
        details: bodyParsed.error.flatten(),
      });
    }

    const existingClaim = await getClaimById(paramParsed.data.id);

    if (!existingClaim) {
      return res.status(404).json({ error: "Claim not found" });
    }

    const updatedClaim = await updateClaimStatus(paramParsed.data.id, bodyParsed.data);
    res.status(200).json(updatedClaim);
  } catch (error) {
    console.error("UPDATE CLAIM STATUS ERROR:", error);
    res.status(500).json({ error: "Failed to update claim status" });
  }
}

export async function updateClaimHandler(req: Request, res: Response) {
  try {
    const paramParsed = claimIdParamSchema.safeParse(req.params);

    if (!paramParsed.success) {
      return res.status(400).json({
        error: "Invalid claim id",
        details: paramParsed.error.flatten(),
      });
    }

    const bodyParsed = updateClaimSchema.safeParse(req.body);

    if (!bodyParsed.success) {
      return res.status(400).json({
        error: "Invalid request body",
        details: bodyParsed.error.flatten(),
      });
    }

    const existingClaim = await getClaimById(paramParsed.data.id);

    if (!existingClaim) {
      return res.status(404).json({ error: "Claim not found" });
    }

    const updatedClaim = await updateClaim(paramParsed.data.id, bodyParsed.data);
    res.status(200).json(updatedClaim);
  } catch (error) {
    console.error("UPDATE CLAIM ERROR:", error);
    res.status(500).json({ error: "Failed to update claim" });
  }
}

export async function deleteClaimHandler(req: Request, res: Response) {
  try {
    const paramParsed = claimIdParamSchema.safeParse(req.params);

    if (!paramParsed.success) {
      return res.status(400).json({
        error: "Invalid claim id",
        details: paramParsed.error.flatten(),
      });
    }

    const deleted = await deleteClaim(paramParsed.data.id);

    if (!deleted) {
      return res.status(404).json({ error: "Claim not found" });
    }

    res.status(200).json({ message: "Claim deleted successfully" });
  } catch (error) {
    console.error("DELETE CLAIM ERROR:", error);
    res.status(500).json({ error: "Failed to delete claim" });
  }
}