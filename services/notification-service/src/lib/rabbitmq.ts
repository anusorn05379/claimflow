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

  await channel.assertQueue("claim.notifications", {
    durable: true,
  });

  await channel.bindQueue("claim.notifications", "claim.events", "claim.created");
  await channel.bindQueue("claim.notifications", "claim.events", "claim.updated");
  await channel.bindQueue("claim.notifications", "claim.events", "claim.status.updated");
  await channel.bindQueue("claim.notifications", "claim.events", "claim.deleted");

  console.log("RabbitMQ connected (notification-service)");
}

export function getChannel() {
  if (!channel) {
    throw new Error("RabbitMQ not initialized");
  }

  return channel;
}