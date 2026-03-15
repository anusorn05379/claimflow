type ClaimEventPayload = {
  id: string;
  claimAmount: number | string;
  status?: string;
};

type WorkflowDecision = {
  status: "UNDER_REVIEW" | "APPROVED";
  reason: string;
};

type ClaimRecord = {
  id: string;
  status: string;
};

function getReviewThreshold() {
  return Number(process.env.WORKFLOW_REVIEW_THRESHOLD || 5000);
}

function getClaimServiceBaseUrl() {
  return process.env.CLAIM_SERVICE_URL || "http://localhost:3001";
}

function normalizeClaimAmount(value: number | string) {
  const amount = typeof value === "number" ? value : Number(value);

  if (Number.isNaN(amount)) {
    throw new Error(`Invalid claim amount: ${value}`);
  }

  return amount;
}

export function evaluateClaimWorkflow(payload: ClaimEventPayload): WorkflowDecision {
  const threshold = getReviewThreshold();
  const claimAmount = normalizeClaimAmount(payload.claimAmount);

  if (claimAmount > threshold) {
    return {
      status: "UNDER_REVIEW",
      reason: `Claim amount ${claimAmount} exceeds threshold ${threshold}`,
    };
  }

  return {
    status: "APPROVED",
    reason: `Claim amount ${claimAmount} is within threshold ${threshold}`,
  };
}

export async function getClaimById(id: string) {
  const response = await fetch(`${getClaimServiceBaseUrl()}/api/claims/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch claim ${id}: ${response.status}`);
  }

  return (await response.json()) as ClaimRecord;
}

export async function applyWorkflowDecision(claimId: string, decision: WorkflowDecision) {
  const existingClaim = await getClaimById(claimId);

  if (!existingClaim) {
    return {
      updated: false,
      reason: `Claim ${claimId} no longer exists`,
    };
  }

  if (existingClaim.status === decision.status) {
    return {
      updated: false,
      reason: `Claim ${claimId} already has status ${decision.status}`,
    };
  }

  const response = await fetch(`${getClaimServiceBaseUrl()}/api/claims/${claimId}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      status: decision.status,
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to update claim ${claimId} to ${decision.status}: ${response.status}`
    );
  }

  return {
    updated: true,
    reason: decision.reason,
  };
}
