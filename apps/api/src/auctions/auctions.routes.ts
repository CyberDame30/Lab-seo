import { Router } from "express";
import { requireAdmin, requireAuth } from "../auth/auth.middleware";
import { CreateAuctionSchema, PlaceBidSchema } from "./auctions.schemas";
import {
  closeExpiredAuctions,
  createAuction,
  getAuction,
  getAuctionWinner,
  listAuctions,
  placeBid
} from "./auctions.service";
import { io } from "../sockets/socket";
import { deleteAuction } from "./auctions.service.js";

export const auctionsRoutes = Router();

auctionsRoutes.get("/", async (_req, res) => {
  const auctions = await listAuctions();
  res.json(auctions);
});

auctionsRoutes.get("/:id", async (req, res) => {
  const auction = await getAuction(req.params.id);

  if (!auction) {
    return res.status(404).json({ message: "Auction not found" });
  }

  res.json(auction);
});

auctionsRoutes.post("/", requireAuth, requireAdmin, async (req, res) => {
  const parsed = CreateAuctionSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid data",
      issues: parsed.error.issues
    });
  }

  const auction = await createAuction({
    ...parsed.data,
    endsAt: new Date(parsed.data.endsAt),
    ownerId: req.user!.id
  });

  io.emit("auction:created", auction);

  res.status(201).json(auction);
});

auctionsRoutes.post("/:id/bids", requireAuth, async (req, res) => {
  const parsed = PlaceBidSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid bid",
      issues: parsed.error.issues
    });
  }

  const result = await placeBid(req.params.id, req.user!.id, parsed.data.amount);

  if (!result.ok) {
    return res.status(400).json({ message: result.message });
  }

  io.to(`auction:${req.params.id}`).emit("bid:new", {
    auctionId: req.params.id,
    currentPrice: result.auction.currentPrice,
    bid: result.bid
  });

  res.status(201).json(result);
});

auctionsRoutes.get("/:id/winner", async (req, res) => {
  const result = await getAuctionWinner(req.params.id);

  if (!result.ok) {
    return res.status(400).json({ message: result.message });
  }

  res.json(result);
});

auctionsRoutes.post("/system/close-expired", async (_req, res) => {
  await closeExpiredAuctions();
  res.json({ message: "Expired auctions closed" });
});

auctionsRoutes.delete(
  "/:id",
  requireAuth,
  requireAdmin,
  async (req, res) => {
    const auction = await deleteAuction(req.params.id);

    res.json({
      ok: true,
      auction
    });
  }
);