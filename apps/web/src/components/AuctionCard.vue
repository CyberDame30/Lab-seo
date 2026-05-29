<template>
  <RouterLink :to="`/auctions/${item.id}`" class="auction-card">
    <img
      :src="item.imageUrl || fallbackImage"
      :alt="item.title"
      class="auction-image"
    />

    <div class="auction-body">
      <div class="auction-date">
        ₴ {{ item.currentPrice.toLocaleString() }}
      </div>

      <h3 class="auction-title">{{ item.title }}</h3>

      <p class="auction-time">
        <AuctionTimer :ends-at="item.endsAt" />
      </p>

      <div class="auction-meta">
        Мін. крок: ₴ {{ item.minStep.toLocaleString() }}
      </div>

      <div class="auction-seller">
        <span class="status-dot"></span>
        <span>{{ item.owner?.email || "HammerTime" }}</span>
      </div>

      <div class="auction-actions">
        <span class="favorite-btn">♡</span>
        <span class="catalog-btn">
          {{ item.isClosed ? "Завершено" : "Деталі" }}
        </span>

        <button class="card-cart-btn" type="button" @click.prevent="cart.toggle(props.item)"> 
          {{ cart.isInCart(props.item.id) ? "У кошику" : "В кошик" }}
        </button>
        
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
import type { Auction } from "../api/auctions.api";
import AuctionTimer from "./AuctionTimer.vue";
import { useCartStore } from "../stores/cart.store";

const cart = useCartStore();

const props = defineProps<{
  item: Auction;
}>();

const fallbackImage =
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80";
</script>