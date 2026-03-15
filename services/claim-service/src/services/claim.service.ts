import { prisma } from "../lib/prisma";
import { getChannel } from "../lib/rabbitmq";
import { generateClaimNumber } from "../utils/generate-claim-number";
import type { CreateClaimInput } from "../validators/claim.validator";
import type { ClaimQueryInput } from "../validators/claim-query.validator";
import type { UpdateClaimStatusInput } from "../validators/update-claim-status.validator";
import type { UpdateClaimInput } from "../validators/update-claim.validator";

export async function createClaim(data: CreateClaimInput) {
  const claimNumber = generateClaimNumber();

  const claim = await prisma.claim.create({
    data: {
      claimNumber,
      policyNumber: data.policyNumber,
      customerName: data.customerName,
      incidentDate: new Date(data.incidentDate),
      claimAmount: data.claimAmount,
      reason: data.reason,
    },
  });

  const channel = getChannel();
  channel.publish(
    "claim.events",
    "claim.created",
    Buffer.from(JSON.stringify(claim)),
    { persistent: true }
  );

  return claim;
}

export async function getClaims(query: ClaimQueryInput) {
  const { page, pageSize, status, policyNumber } = query;

  const where = {
    ...(status ? { status } : {}),
    ...(policyNumber
      ? {
          policyNumber: {
            contains: policyNumber,
          },
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.claim.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.claim.count({ where }),
  ]);

  return {
    data: items,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  };
}

export async function getClaimById(id: string) {
  return prisma.claim.findUnique({
    where: { id },
  });
}

export async function updateClaimStatus(id: string, data: UpdateClaimStatusInput) {
  const claim = await prisma.claim.update({
    where: { id },
    data: {
      status: data.status,
    },
  });

  const channel = getChannel();
  channel.publish(
    "claim.events",
    "claim.status.updated",
    Buffer.from(JSON.stringify(claim)),
    { persistent: true }
  );

  return claim;
}

export async function updateClaim(id: string, data: UpdateClaimInput) {
  const claim = await prisma.claim.update({
    where: { id },
    data: {
      policyNumber: data.policyNumber,
      customerName: data.customerName,
      incidentDate: new Date(data.incidentDate),
      claimAmount: data.claimAmount,
      reason: data.reason,
    },
  });

  const channel = getChannel();
  channel.publish(
    "claim.events",
    "claim.updated",
    Buffer.from(JSON.stringify(claim)),
    { persistent: true }
  );

  return claim;
}

export async function deleteClaim(id: string) {
  const existing = await prisma.claim.findUnique({
    where: { id },
  });

  if (!existing) return null;

  await prisma.claim.delete({
    where: { id },
  });

  const channel = getChannel();
  channel.publish(
    "claim.events",
    "claim.deleted",
    Buffer.from(JSON.stringify(existing)),
    { persistent: true }
  );

  return existing;
}