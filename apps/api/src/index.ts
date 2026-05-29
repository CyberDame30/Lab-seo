import "dotenv/config";
import http from "http";
import { createApp } from "./app";
import { env } from "./lib/env";
import { initSocket } from "./sockets/socket";
import { closeExpiredAuctions } from "./auctions/auctions.service";

const app = createApp();
const server = http.createServer(app);

initSocket(server);

setInterval(async () => {
  await closeExpiredAuctions();
}, 30_000);

server.listen(Number(env.PORT), () => {
  console.log(`API listening on http://localhost:${env.PORT}`);
});