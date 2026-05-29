<template>
  <main class="admin-dashboard-page">
    <section class="admin-dashboard-card">
      <div class="admin-dashboard-head">
        <div>
          <span class="register-badge">ADMIN DASHBOARD</span>
          <h1>Панель адміністратора</h1>
          <p>Огляд аукціонів, ставок і активності платформи.</p>
        </div>

        <RouterLink to="/admin/auctions/new" class="register-btn dashboard-create-btn">
          Створити аукціон
        </RouterLink>
      </div>

      <div class="dashboard-stats">
        <div class="stat-card">
          <span>Усього аукціонів</span>
          <strong>{{ auctions.length }}</strong>
        </div>

        <div class="stat-card">
          <span>Активні</span>
          <strong>{{ activeAuctions }}</strong>
        </div>

        <div class="stat-card">
          <span>Завершені</span>
          <strong>{{ closedAuctions }}</strong>
        </div>

        <div class="stat-card">
          <span>Загальна кількість ставок</span>
          <strong>{{ bidsCount }}</strong>
        </div>
      </div>

      <div class="dashboard-table-wrap">
        <table class="dashboard-table">
          <thead>
            <tr>
              <th>Лот</th>
              <th>Поточна ціна</th>
              <th>Ставки</th>
              <th>Статус</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="auction in auctions" :key="auction.id">
              <td>
                <div class="table-auction-title">
                  <img :src="auction.imageUrl || fallbackImage" alt="" />
                  <span>{{ auction.title }}</span>
                </div>
              </td>

              <td>₴ {{ auction.currentPrice.toLocaleString() }}</td>
              <td>{{ auction.bids.length }}</td>
              <td>
                <span :class="['status-pill', auction.isClosed ? 'closed' : 'active']">
                  {{ auction.isClosed ? "Завершено" : "Активний" }}
                </span>
              </td>

              <td>
                <RouterLink :to="`/auctions/${auction.id}`" class="table-link">
                  Відкрити
                </RouterLink>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-if="loading" class="empty-state">Завантаження...</div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
import { computed, onMounted, ref } from "vue";
import { getAuctions, type Auction } from "../api/auctions.api";

const auctions = ref<Auction[]>([]);
const loading = ref(true);

const fallbackImage =
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=200&q=80";

const activeAuctions = computed(() =>
  auctions.value.filter((item) => !item.isClosed).length
);

const closedAuctions = computed(() =>
  auctions.value.filter((item) => item.isClosed).length
);

const bidsCount = computed(() =>
  auctions.value.reduce((sum, item) => sum + item.bids.length, 0)
);

onMounted(async () => {
  try {
    auctions.value = await getAuctions();
  } finally {
    loading.value = false;
  }
});
</script>