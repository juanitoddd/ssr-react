import { trpcHandler } from "./trpc-handler";
import { apply, serve } from "@photonjs/fastify";
import fastify, { type FastifyInstance } from "fastify";
import rawBody from "fastify-raw-body";

const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

export default await startServer();

async function startServer(): Promise<FastifyInstance> {
  const app = fastify({
    // Ensures proper HMR support
    forceCloseConnections: true,
  });

  // /!\ Mandatory if you need to access the request body in any Universal Middleware or Handler
  await app.register(rawBody);

  await apply(app, [
    // tRPC route. See https://trpc.io/docs/server/adapters
    trpcHandler("/api/trpc"),
  ]);

  return serve(app, {
    port,
  });
}
