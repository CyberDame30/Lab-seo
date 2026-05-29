<template>
  <main class="profile-page">
    <section class="profile-shell">
      <aside class="profile-sidebar">
        <div class="profile-avatar">
          {{ userInitial }}
        </div>

        <h2>{{ auth.user?.email }}</h2>

        <span class="profile-role" :class="auth.user?.role?.toLowerCase()">
          {{ auth.user?.role }}
        </span>

        <div class="profile-nav">
          <button
            v-for="tab in visibleTabs"
            :key="tab.key"
            :class="{ active: activeTab === tab.key }"
            @click="activeTab = tab.key"
          >
            <span>{{ tab.icon }}</span>
            {{ tab.label }}
          </button>
        </div>

        <button class="profile-logout" @click="logout">
          Вийти з акаунта
        </button>
      </aside>

      <section class="profile-content">
        <div class="profile-head">
          <div>
            <span class="register-badge">Особистий кабінет</span>
            <h1>Мій профіль</h1>
            <p>Керуйте акаунтом, ставками, обраними лотами та робочими діями.</p>
          </div>
        </div>

        <div v-if="activeTab === 'overview'" class="profile-grid">
          <article class="profile-stat">
            <span>Активна роль</span>
            <strong>{{ auth.user?.role }}</strong>
          </article>

          <article class="profile-stat">
            <span>Мої ставки</span>
            <strong>{{ myBidsCount }}</strong>
          </article>

          <article class="profile-stat">
            <span>Обрані лоти</span>
            <strong>{{ savedCount }}</strong>
          </article>

          <article class="profile-stat">
            <span>Статус</span>
            <strong>Online</strong>
          </article>
        </div>

        <div v-if="activeTab === 'bids'" class="profile-panel">
          <h2>Мої ставки</h2>

          <div v-if="myBidAuctions.length === 0" class="empty-state">
            Ви ще не робили ставок.
          </div>

          <RouterLink
            v-for="auction in myBidAuctions"
            :key="auction.id"
            :to="`/auctions/${auction.id}`"
            class="profile-auction-row"
          >
            <img :src="auction.imageUrl || fallbackImage" alt="" />
            <div>
              <strong>{{ auction.title }}</strong>
              <span>Поточна ціна: ₴ {{ auction.currentPrice.toLocaleString() }}</span>
            </div>
            <b>{{ auction.isClosed ? "Завершено" : "Активний" }}</b>
          </RouterLink>
        </div>

        <div v-if="activeTab === 'saved'" class="profile-panel">
          <h2>Обрані лоти</h2>
          <div class="empty-state">
            Функція збережених лотів готова для підключення до backend.
          </div>
        </div>

        <div v-if="activeTab === 'admin'" class="profile-panel">
          <h2>Admin workspace</h2>

          <div class="admin-actions-grid">
            <RouterLink to="/admin" class="admin-action-card">
              <span>📊</span>
              <strong>Dashboard</strong>
              <p>Аналітика, кількість ставок і статуси лотів.</p>
            </RouterLink>

            <RouterLink to="/admin/auctions/new" class="admin-action-card">
              <span>➕</span>
              <strong>Створити лот</strong>
              <p>Додати новий аукціон з фото, ціною та таймером.</p>
            </RouterLink>

            <RouterLink to="/" class="admin-action-card">
              <span>🔎</span>
              <strong>Перегляд аукціонів</strong>
              <p>Перевірити, як лоти виглядають для користувачів.</p>
            </RouterLink>
          </div>
        </div>

        <div v-if="activeTab === 'settings'" class="profile-panel">
          <h2>Налаштування</h2>

          <form class="profile-settings" @submit.prevent>
            <label>
              <span>Email</span>
              <input :value="auth.user?.email" disabled />
            </label>

            <label>
              <span>Роль</span>
              <input :value="auth.user?.role" disabled />
            </label>

            <label>
              <span>Мова інтерфейсу</span>
              <select>
                <option>Українська</option>
                <option>English</option>
              </select>
            </label>

            <button class="register-btn" type="button">
              Зберегти зміни
            </button>
          </form>
        </div>
      </section>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth.store";
import { getAuctions, type Auction } from "../api/auctions.api";

const auth = useAuthStore();
const router = useRouter();

const activeTab = ref("overview");
const auctions = ref<Auction[]>([]);

const fallbackImage =
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80";

const tabs = [
  { key: "overview", label: "Огляд", icon: "🏠", roles: ["USER", "ADMIN"] },
  { key: "bids", label: "Мої ставки", icon: "💰", roles: ["USER", "ADMIN"] },
  { key: "saved", label: "Обране", icon: "♡", roles: ["USER", "ADMIN"] },
  { key: "admin", label: "Admin workspace", icon: "🛠", roles: ["ADMIN"] },
  { key: "settings", label: "Налаштування", icon: "⚙️", roles: ["USER", "ADMIN"] }
];

const visibleTabs = computed(() =>
  tabs.filter((tab) => tab.roles.includes(auth.user?.role || "USER"))
);

const userInitial = computed(() =>
  auth.user?.email?.[0]?.toUpperCase() || "U"
);

const myBidAuctions = computed(() => {
  if (!auth.user) return [];

  return auctions.value.filter((auction) =>
    auction.bids.some((bid) => bid.user.id === auth.user?.id)
  );
});

const myBidsCount = computed(() => {
  if (!auth.user) return 0;

  return auctions.value.reduce((count, auction) => {
    return count + auction.bids.filter((bid) => bid.user.id === auth.user?.id).length;
  }, 0);
});

const savedCount = computed(() => 0);

function logout() {
  auth.logout();
  router.push("/");
}

onMounted(async () => {
  auctions.value = await getAuctions();
});
</script>