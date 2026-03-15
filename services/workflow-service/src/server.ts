import "dotenv/config";
import app from "./app";
import { connectRabbitMQ } from "./lib/rabbitmq";
import { startClaimConsumer } from "./consumers/claim.consumer";

const port = Number(process.env.PORT || 3004);

async function start() {
  try {
    await connectRabbitMQ();
    await startClaimConsumer();

    app.listen(port, () => {
      console.log(`workflow-service running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start workflow-service:", error);
    process.exit(1);
  }
}

start();
