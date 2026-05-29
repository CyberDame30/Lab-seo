import { http } from "./http";

export type Bid = {
  id: string;
  amount: number;
  createdAt: string;
  user: {
    id: string;
    email: string;
  };
};

export type Auction = {
  id: string;
  title: string;
  description?: string | null;
  imageUrl?: string | null;
  category: string;
  startPrice: number;
  currentPrice: number;
  minStep: number;
  endsAt: string;
  isClosed: boolean;
  createdAt: string;
  owner?: {
    id: string;
    email: string;
    name?: string | null;
  };
  bids: Bid[];
};

export async function getAuctions() {
  const { data } = await http.get<Auction[]>("/api/auctions");
  return data;
}

export async function getAuction(id: string) {
  const { data } = await http.get<Auction>(`/api/auctions/${id}`);
  return data;
}

export async function createAuction(payload: {
  title: string;
  description?: string;
  imageUrl?: string;
  category: string;
  startPrice: number;
  minStep: number;
  endsAt: string;
}) {
  const { data } = await http.post<Auction>("/api/auctions", payload);
  return data;
}

export async function placeBid(auctionId: string, amount: number) {
  const { data } = await http.post(`/api/auctions/${auctionId}/bids`, {
    amount
  });
  return data;
}

export async function getAuctionWinner(auctionId: string) {
  const { data } = await http.get<{
    ok: boolean;
    winner: null | { id: string; email: string };
    winningBid?: number;
    message?: string;
  }>(`/api/auctions/${auctionId}/winner`);

  return data;
}

export async function deleteAuction(id: string) {
  const { data } = await http.delete(`/api/auctions/${id}`);
  return data;
}