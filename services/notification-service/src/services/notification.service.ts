import { prisma } from "../lib/prisma";

type NotificationInput = {
  eventType: string;
  title: string;
  message: string;
  claimId?: string | null;
  claimNumber?: string | null;
  status?: string | null;
};

export async function createNotificationLog(data: NotificationInput) {
  return prisma.notificationLog.create({
    data: {
      eventType: data.eventType,
      title: data.title,
      message: data.message,
      claimId: data.claimId ?? null,
      claimNumber: data.claimNumber ?? null,
      status: data.status ?? null,
    },
  });
}

export async function getNotificationLogs(query: {
  page: number;
  pageSize: number;
  eventType?: string;
  claimId?: string;
  isRead?: boolean;
}) {
  const { page, pageSize, eventType, claimId, isRead } = query;

  const where = {
    ...(eventType ? { eventType } : {}),
    ...(claimId ? { claimId } : {}),
    ...(typeof isRead === "boolean" ? { isRead } : {}),
  };

  const [items, total] = await Promise.all([
    prisma.notificationLog.findMany({
      where,
      orderBy: {
        sentAt: "desc",
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.notificationLog.count({ where }),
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

export async function getNotificationById(id: string) {
  return prisma.notificationLog.findUnique({
    where: { id },
  });
}

export async function markNotificationAsRead(id: string) {
  return prisma.notificationLog.update({
    where: { id },
    data: {
      isRead: true,
    },
  });
}