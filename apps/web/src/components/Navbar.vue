<template>
  <header class="border-b bg-white">
    <div class="mx-auto flex max-w-5xl items-center justify-between p-4">
      <RouterLink class="font-semibold" to="/">Realtime Auction</RouterLink>

      <div class="flex items-center gap-3">
        <RouterLink class="text-sm underline" to="/">Auctions</RouterLink>

        <RouterLink
          v-if="auth.user?.role === 'ADMIN'"
          class="text-sm underline"
          to="/admin/auctions/new"
        >
          New Auction
        </RouterLink>

        <template v-if="!auth.user">
          <RouterLink class="text-sm underline" to="/login">Login</RouterLink>
          <RouterLink class="text-sm underline" to="/register">Register</RouterLink>
        </template>

        <template v-else>
          <span class="text-sm">{{ auth.user.email }} ({{ auth.user.role }})</span>
          <button class="rounded bg-slate-900 px-3 py-1 text-sm text-white" @click="auth.logout()">
            Logout
          </button>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useAuthStore } from "../stores/auth.store";
const auth = useAuthStore();
</script>