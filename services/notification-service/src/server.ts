import app from "./app";
import { connectRabbitMQ } from "./lib/rabbitmq";
import { startClaimConsumer } from "./consumers/claim.consumer";

const port = Number(process.env.PORT || 3003);

async function start() {
  try {
    await connectRabbitMQ();
    await startClaimConsumer();

    app.listen(port, () => {
      console.log(`notification-service running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start notification-service:", error);
    process.exit(1);
  }
}

start();