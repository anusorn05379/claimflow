import amqp from "amqplib";

let channel: amqp.Channel | null = null;

export async function connectRabbitMQ() {
  const connection = await amqp.connect(
    process.env.RABBITMQ_URL || "amqp://guest:guest@localhost:5672"
  );

  channel = await connection.createChannel();

  await channel.assertExchange("claim.events", "topic", {
    durable: true,
  });

  await channel.assertQueue("claim.workflow", {
    durable: true,
  });

  await channel.bindQueue("claim.workflow", "claim.events", "claim.created");

  console.log("RabbitMQ connected (workflow-service)");
}

export function getChannel() {
  if (!channel) {
    throw new Error("RabbitMQ not initialized");
  }

  return channel;
}
