import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";

export async function listAuctions() {
  await closeExpiredAuctions();

  return prisma.auction.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      owner: {
        select: {
          id: true,
          email: true,
          name: true
        }
      },
      bids: {
        orderBy: { createdAt: "desc" },
        take: 1,
        include: {
          user: {
            select: {
              id: true,
              email: true
            }
          }
        }
      }
    }
  });
}

export async function getAuction(id: string) {
  await closeExpiredAuctions();

  return prisma.auction.findUnique({
    where: { id },
    include: {
      owner: {
        select: {
          id: true,
          email: true,
          name: true
        }
      },
      bids: {
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: {
              id: true,
              email: true
            }
          }
        }
      }
    }
  });
}

export async function createAuction(input: {
  title: string;
  description?: string;
  imageUrl?: string;
  category: string;
  startPrice: number;
  minStep: number;
  endsAt: Date;
  ownerId: string;
}) {
  return prisma.auction.create({
    data: {
      title: input.title,
      description: input.description,
      imageUrl: input.imageUrl,
      category: input.category,
      startPrice: input.startPrice,
      minStep: input.minStep,
      currentPrice: input.startPrice,
      endsAt: input.endsAt,
      ownerId: input.ownerId
    }
  });
}

export async function deleteAuction(id: string) {
  return prisma.$transaction(async (tx) => {
    await tx.bid.deleteMany({
      where: {
        auctionId: id
      }
    });

    return tx.auction.delete({
      where: {
        id
      }
    });
  });
}

export async function placeBid(auctionId: string, userId: string, amount: number) {
  return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
    const auction = await tx.auction.findUnique({
      where: { id: auctionId }
    });

    if (!auction) {
      return { ok: false as const, message: "Auction not found" };
    }

    const now = new Date();

    if (auction.isClosed || auction.endsAt <= now) {
      await tx.auction.update({
        where: { id: auctionId },
        data: { isClosed: true }
      });

      return { ok: false as const, message: "Auction is closed" };
    }

    const minAllowedBid = auction.currentPrice + auction.minStep;

    if (amount < minAllowedBid) {
      return {
        ok: false as const,
        message: `Bid is too low. Minimum bid is ${minAllowedBid}`
      };
    }

    const bid = await tx.bid.create({
      data: {
        amount,
        userId,
        auctionId
      },
      include: {
        user: {
          select: {
            id: true,
            email: true
          }
        }
      }
    });

    const updatedAuction = await tx.auction.update({
      where: { id: auctionId },
      data: {
        currentPrice: amount
      }
    });

    return {
      ok: true as const,
      bid,
      auction: updatedAuction
    };
  });
}

export async function closeExpiredAuctions() {
  const now = new Date();

  await prisma.auction.updateMany({
    where: {
      isClosed: false,
      endsAt: {
        lte: now
      }
    },
    data: {
      isClosed: true
    }
  });
}

export async function getAuctionWinner(auctionId: string) {
  const auction = await prisma.auction.findUnique({
    where: { id: auctionId }
  });

  if (!auction) {
    return { ok: false as const, message: "Auction not found" };
  }

  if (!auction.isClosed && auction.endsAt > new Date()) {
    return { ok: false as const, message: "Auction is not finished yet" };
  }

  const winnerBid = await prisma.bid.findFirst({
    where: { auctionId },
    orderBy: { amount: "desc" },
    include: {
      user: {
        select: {
          id: true,
          email: true
        }
      }
    }
  });

  if (!winnerBid) {
    return { ok: true as const, winner: null };
  }

  return {
    ok: true as const,
    winner: winnerBid.user,
    winningBid: winnerBid.amount
  };
}