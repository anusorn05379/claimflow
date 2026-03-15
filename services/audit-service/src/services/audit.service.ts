import { prisma } from "../lib/prisma";
import { AuditQueryInput } from "../validators/audit-query.validator";

export async function getAuditLogs(query: AuditQueryInput) {
  const { page, pageSize, eventType, claimId } = query;

  const where = {
    ...(eventType ? { eventType } : {}),
    ...(claimId ? { claimId } : {}),
  };

  const [items, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      orderBy: {
        processedAt: "desc",
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.auditLog.count({ where }),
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

export async function getAuditLogById(id: string) {
  return prisma.auditLog.findUnique({
    where: { id },
  });
}