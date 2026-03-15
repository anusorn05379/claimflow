import { prisma } from "../lib/prisma";
import { getChannel } from "../lib/rabbitmq";

type ClaimEventPayload = {
  id?: string;
  claimNumber?: string;
  status?: string;
  [key: string]: unknown;
};

export async function startClaimConsumer() {
  const channel = getChannel();

  await channel.consume("claim.audit", async (message) => {
    if (!message) return;

    try {
      const routingKey = message.fields.routingKey;
      const rawPayload = message.content.toString();
      const payload = JSON.parse(rawPayload) as ClaimEventPayload;

      await prisma.auditLog.create({
        data: {
          eventType: routingKey,
          routingKey,
          claimId: payload.id ?? null,
          claimNumber: payload.claimNumber ?? null,
          status: payload.status ?? null,
          payload: rawPayload,
        },
      });

      console.log(`[audit-service] processed: ${routingKey}`);
      channel.ack(message);
    } catch (error) {
      console.error("[audit-service] failed to process message:", error);

      // รอบแรกให้ reject แล้วไม่ requeue เพื่อกันลูป
      channel.nack(message, false, false);
    }
  });

  console.log("[audit-service] consumer started on queue: claim.audit");
}