import { getChannel } from "../lib/rabbitmq";
import { createNotificationLog } from "../services/notification.service";

type ClaimEventPayload = {
  id?: string;
  claimNumber?: string;
  customerName?: string;
  status?: string;
  [key: string]: unknown;
};

function buildNotification(routingKey: string, payload: ClaimEventPayload) {
  const claimNumber = payload.claimNumber ?? "Unknown Claim";
  const customerName = payload.customerName ?? "Unknown Customer";
  const status = payload.status ?? null;

  switch (routingKey) {
    case "claim.created":
      return {
        title: "New claim created",
        message: `${claimNumber} was created for ${customerName}.`,
      };

    case "claim.updated":
      return {
        title: "Claim updated",
        message: `${claimNumber} was updated.`,
      };

    case "claim.status.updated":
      return {
        title: "Claim status updated",
        message: `${claimNumber} status changed to ${status}.`,
      };

    case "claim.deleted":
      return {
        title: "Claim deleted",
        message: `${claimNumber} was deleted.`,
      };

    default:
      return {
        title: "Claim event",
        message: `${claimNumber} triggered event ${routingKey}.`,
      };
  }
}

export async function startClaimConsumer() {
  const channel = getChannel();

  await channel.consume("claim.notifications", async (message) => {
    if (!message) return;

    try {
      const routingKey = message.fields.routingKey;
      const rawPayload = message.content.toString();
      const payload = JSON.parse(rawPayload) as ClaimEventPayload;

      const notification = buildNotification(routingKey, payload);

      await createNotificationLog({
        eventType: routingKey,
        title: notification.title,
        message: notification.message,
        claimId: payload.id ?? null,
        claimNumber: payload.claimNumber ?? null,
        status: payload.status ?? null,
      });

      console.log(`[notification-service] processed: ${routingKey}`);
      channel.ack(message);
    } catch (error) {
      console.error("[notification-service] failed to process message:", error);
      channel.nack(message, false, false);
    }
  });

  console.log("[notification-service] consumer started on queue: claim.notifications");
}