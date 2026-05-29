import { defineStore } from "pinia";
import type { Auction } from "../api/auctions.api";

export const useSavedStore = defineStore("saved", {
  state: () => ({
    items: JSON.parse(localStorage.getItem("savedAuctions") || "[]") as Auction[]
  }),

  getters: {
    count: (state) => state.items.length,
    isSaved: (state) => {
      return (auctionId: string) => state.items.some((item) => item.id === auctionId);
    }
  },

  actions: {
    toggle(auction: Auction) {
      const exists = this.items.some((item) => item.id === auction.id);

      if (exists) {
        this.items = this.items.filter((item) => item.id !== auction.id);
      } else {
        this.items.unshift(auction);
      }

      localStorage.setItem("savedAuctions", JSON.stringify(this.items));
    },

    remove(auctionId: string) {
      this.items = this.items.filter((item) => item.id !== auctionId);
      localStorage.setItem("savedAuctions", JSON.stringify(this.items));
    }
  }
});