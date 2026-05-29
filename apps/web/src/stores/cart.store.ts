import { defineStore } from "pinia";
import type { Auction } from "../api/auctions.api";

export type CartItem = Auction;

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: JSON.parse(localStorage.getItem("cartItems") || "[]") as CartItem[]
  }),

  getters: {
    count: (state) => state.items.length,

    total: (state) =>
      state.items.reduce((sum, item) => sum + item.currentPrice, 0),

    isInCart: (state) => {
      return (auctionId: string) =>
        state.items.some((item) => item.id === auctionId);
    }
  },

  actions: {
    save() {
      localStorage.setItem("cartItems", JSON.stringify(this.items));
    },

    add(item: Auction) {
      const exists = this.items.some((cartItem) => cartItem.id === item.id);

      if (!exists) {
        this.items.unshift(item);
        this.save();
      }
    },

    remove(auctionId: string) {
      this.items = this.items.filter((item) => item.id !== auctionId);
      this.save();
    },

    toggle(item: Auction) {
      if (this.isInCart(item.id)) {
        this.remove(item.id);
      } else {
        this.add(item);
      }
    },

    clear() {
      this.items = [];
      this.save();
    }
  }
});