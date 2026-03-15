import { getChannel } from "../lib/rabbitmq";
import {
  applyWorkflowDecision,
  evaluateClaimWorkflow,
} from "../services/workflow.service";

type ClaimEventPayload = {
  id?: string;
  claimAmount?: number | string;
  claimNumber?: string;
};

export async function startClaimConsumer() {
  const channel = getChannel();

  await channel.consume("claim.workflow", async (message) => {
    if (!message) return;

    try {
      const routingKey = message.fields.routingKey;
      const payload = JSON.parse(message.content.toString()) as ClaimEventPayload;

      if (!payload.id || payload.claimAmount === undefined) {
        throw new Error("Missing required workflow payload fields");
      }

      const decision = evaluateClaimWorkflow({
        id: payload.id,
        claimAmount: payload.claimAmount,
      });

      const result = await applyWorkflowDecision(payload.id, decision);

      console.log(
        `[workflow-service] processed ${routingKey} for ${payload.claimNumber ?? payload.id}: ${result.reason}`
      );

      channel.ack(message);
    } catch (error) {
      console.error("[workflow-service] failed to process message:", error);
      channel.nack(message, false, false);
    }
  });

  console.log("[workflow-service] consumer started on queue: claim.workflow");
}
