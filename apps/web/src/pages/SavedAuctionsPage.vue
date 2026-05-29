<template>
  <main class="content-section">
    <div class="main-container">
      <section class="section-head">
        <span class="section-badge">♡ Обране</span>
        <h1>Збережені лоти</h1>
      </section>

      <div class="saved-content">
        <div v-if="saved.items.length === 0" class="empty-state">
          Поки що немає збережених лотів.
        </div>

        <div v-else class="auction-grid">
          <AuctionCard
            v-for="item in saved.items"
            :key="item.id"
            :item="item"
          />
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import AuctionCard from "../components/AuctionCard.vue";
import { useSavedStore } from "../stores/saved.store";

const saved = useSavedStore();
</script>