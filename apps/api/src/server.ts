import app from "./app";
import { env } from "./config/env";

const server = app.listen(env.PORT, "127.0.0.1", () => {
  console.log(`[api] petshop.az api ready on http://127.0.0.1:${env.PORT}`);
});

function shutdown(signal: string): void {
  console.log(`[api] ${signal} received, closing server`);
  server.close(() => process.exit(0));
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
