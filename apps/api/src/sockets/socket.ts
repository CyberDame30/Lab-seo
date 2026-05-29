import { Server, Socket } from "socket.io";
import type { Server as HttpServer } from "http";
import { env } from "../lib/env";

export let io: Server;

export function initSocket(server: HttpServer) {
  io = new Server(server, {
    cors: {
      origin: env.CORS_ORIGIN,
      credentials: true
    }
  });

  io.on("connection", (socket: Socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("auction:join", (auctionId: string) => {
      socket.join(`auction:${auctionId}`);
    });

    socket.on("auction:leave", (auctionId: string) => {
      socket.leave(`auction:${auctionId}`);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });

  console.log("Socket.IO initialized");
}