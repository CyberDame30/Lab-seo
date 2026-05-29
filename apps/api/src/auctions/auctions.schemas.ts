import { z } from "zod";

export const CreateAuctionSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
  category: z.string().min(2),
  startPrice: z.number().int().positive(),
  minStep: z.number().int().positive(),
  endsAt: z.string().datetime()
});

export const PlaceBidSchema = z.object({
  amount: z.number().int().positive()
});