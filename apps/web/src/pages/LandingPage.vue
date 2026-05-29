<template>
  <main class="content-section">
    <div class="main-container">
      <section class="section-head">
        <span class="section-badge">Live торги</span>
        <h1>Розклад аукціонів</h1>
      </section>

      <div class="content-body">
        <aside class="left-panel">
          <div class="tabs-box">
            <button class="tab-link active">
              Все Live Торги ({{ filteredAuctions.length }})
            </button>
            <button class="tab-link">Архів торгів</button>
          </div>

          <div class="sidebar">
            <button
              v-for="category in categories"
              :key="category"
              class="sidebar-item"
              :class="{ active: selectedCategory === category }"
              type="button"
              @click="selectedCategory = category"
            >
              <span>{{ category }}</span>
              <span>{{ categoryCount(category) }}</span>
            </button>
          </div>
        </aside>

        <section class="auction-list-section">
          <div class="catalog-toolbar">
            <div>
              <strong>{{ selectedCategory }}</strong>
              <span>{{ filteredAuctions.length }} лотів</span>
            </div>

            <input
              v-model="search"
              class="catalog-search"
              placeholder="Пошук у категорії..."
            />
          </div>

          <div v-if="loading" class="empty-state">Завантаження...</div>

          <div v-else-if="filteredAuctions.length === 0" class="empty-state">
            У цій категорії лотів поки немає.
          </div>

          <div v-else class="auction-grid">
            <AuctionCard
              v-for="auction in filteredAuctions"
              :key="auction.id"
              :item="auction"
            />
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import AuctionCard from "../components/AuctionCard.vue";
import { getAuctions, type Auction } from "../api/auctions.api";

const auctions = ref<Auction[]>([]);
const loading = ref(true);
const search = ref("");
const selectedCategory = ref("Усі категорії");

const categories = [
  "Усі категорії",
  "Техніка",
  "Монети",
  "Колекції",
  "Мистецтво",
  "Антикваріат",
  "Інше"
];

const filteredAuctions = computed(() => {
  return auctions.value.filter((auction) => {
    const matchesCategory =
      selectedCategory.value === "Усі категорії" ||
      auction.category === selectedCategory.value;

    const normalizedSearch = search.value.trim().toLowerCase();

    const matchesSearch =
      !normalizedSearch ||
      auction.title.toLowerCase().includes(normalizedSearch) ||
      auction.description?.toLowerCase().includes(normalizedSearch) ||
      auction.category.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });
});

function categoryCount(category: string) {
  if (category === "Усі категорії") return auctions.value.length;

  return auctions.value.filter((auction) => auction.category === category).length;
}

onMounted(async () => {
  try {
    auctions.value = await getAuctions();
  } finally {
    loading.value = false;
  }
});
</script>