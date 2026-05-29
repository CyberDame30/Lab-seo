<template>
  <header class="header">
    <div class="container header-top">
      <nav class="header-left">
        <RouterLink to="/" class="mini-link danger">Реклама лотів</RouterLink>
        <RouterLink to="/" class="mini-link">Top 100</RouterLink>
        <RouterLink to="/" class="mini-link live">LIVE</RouterLink>
        <RouterLink v-if="auth.user?.role === 'ADMIN'" to="/admin" class="mini-link">Адмінка</RouterLink>
      </nav>

      <div class="header-right">
        <div class="lang-switch">
          <span class="lang">EN</span>
          <span class="lang-divider"></span>
          <span class="lang active">UA</span>
        </div>

        <button class="sell-btn" type="button" @click="goToCreateAuction">
          Продати
        </button>

        <template v-if="!auth.user">
          <RouterLink to="/login" class="mini-link">Увійти</RouterLink>
          <RouterLink to="/register" class="mini-link">Реєстрація</RouterLink>
        </template>

        <div v-else class="user-menu">
          <button
            class="user-menu-btn"
            type="button"
            @click="isDropdownOpen = !isDropdownOpen"
          >
            <span class="user-avatar">
              {{ auth.user.email[0].toUpperCase() }}
            </span>

            <span class="user-email">
              {{ auth.user.email }}
            </span>

            <span class="user-arrow">⌄</span>
          </button>

          <div v-if="isDropdownOpen" class="user-dropdown">
            <div class="user-dropdown-head">
              <strong>{{ auth.user.email }}</strong>
              <span>{{ auth.user.role }}</span>
            </div>

            <RouterLink
              v-if="auth.user.role === 'ADMIN'"
              to="/admin/auctions/new"
              class="dropdown-link"
              @click="closeDropdown"
            >
              Створити аукціон
            </RouterLink>

            <RouterLink to="/profile" class="dropdown-link" @click="closeDropdown">Мій профіль</RouterLink>

            <button
              class="dropdown-link danger-link"
              type="button"
              @click="logout"
            >
              Вийти
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="container header-main">
      <RouterLink to="/" class="logo-link">
        <img
          src="/images/logopage.png"
          alt="HammerTime Auction"
          class="logo"
        />
      </RouterLink>

      <div class="search-panel">
        <input
          :value="search"
          class="search-input"
          type="text"
          placeholder="Пошук"
          @input="onSearchInput"
        />

        <select
          :value="selectedCategory"
          class="category-select"
          @change="onCategoryChange"
        >
          <option
            v-for="category in categories"
            :key="category"
            :value="category"
          >
            {{ category }}
          </option>
        </select>

        <button class="voice-btn" type="button" aria-label="Voice search">
          ◉
        </button>

        <button class="search-btn" type="button" aria-label="Search">
          ⌕
        </button>
      </div>

      <RouterLink to="/cart" class="cart-box">
        <div class="cart-icon">▰</div>
        <span>{{ cart.count ? `Кошик: ${cart.count}` : "Кошик порожній" }}</span>
      </RouterLink>
      
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth.store";
import { useCartStore } from "../stores/cart.store";

const cart = useCartStore();

const props = defineProps<{
  search: string;
  selectedCategory: string;
  categories: string[];
}>();

const emit = defineEmits<{
  (e: "update:search", value: string): void;
  (e: "update:selectedCategory", value: string): void;
}>();

const auth = useAuthStore();
const router = useRouter();
const isDropdownOpen = ref(false);

function onSearchInput(event: Event) {
  const target = event.target as HTMLInputElement;
  emit("update:search", target.value);
}

function onCategoryChange(event: Event) {
  const target = event.target as HTMLSelectElement;
  emit("update:selectedCategory", target.value);
}

function closeDropdown() {
  isDropdownOpen.value = false;
}

function logout() {
  auth.logout();
  closeDropdown();
  router.push("/");
}

function goToCreateAuction() {
  if (!auth.user) {
    router.push("/login");
    return;
  }

  if (auth.user.role === "ADMIN") {
    router.push("/admin/auctions/new");
    return;
  }

  router.push("/");
}

void props;
</script>