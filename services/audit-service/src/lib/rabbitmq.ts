import amqp from "amqplib";

let channel: amqp.Channel | null = null;
const CLAIM_AUDIT_ROUTING_KEYS = [
  "claim.created",
  "claim.updated",
  "claim.status.updated",
  "claim.deleted",
];

export async function connectRabbitMQ() {
  const connection = await amqp.connect(
    process.env.RABBITMQ_URL || "amqp://guest:guest@localhost:5672"
  );

  channel = await connection.createChannel();

  await channel.assertExchange("claim.events", "topic", {
    durable: true,
  });

  await channel.assertQueue("claim.audit", {
    durable: true,
  });

  await Promise.all(
    CLAIM_AUDIT_ROUTING_KEYS.map((routingKey) =>
      channel!.bindQueue("claim.audit", "claim.events", routingKey)
    )
  );

  console.log("RabbitMQ connected (audit-service)");
}

export function getChannel() {
  if (!channel) {
    throw new Error("RabbitMQ not initialized");
  }

  return channel;
}
