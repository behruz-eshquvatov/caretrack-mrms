import { connectDb } from "./src/config/db.js";
import { env } from "./src/config/env.js";
import { createApp } from "./src/app.js";

try {
  await connectDb();
  const app = createApp();
  app.listen(env.PORT, () => {
    console.log(`CareTrack MRMS API running on http://localhost:${env.PORT}/api/v1`);
    console.log(`MongoDB: ${env.MONGODB_URI}`);
  });
} catch (error) {
  console.error("Failed to start API server");
  console.error(error);
  process.exit(1);
}
