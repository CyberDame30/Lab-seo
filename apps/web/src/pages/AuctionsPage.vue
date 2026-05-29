<template>
  <div>
    <h1 class="mb-4 text-2xl font-semibold">Active auctions</h1>

    <div v-if="loading" class="text-sm">Loading...</div>
    <div v-else class="grid gap-3 md:grid-cols-2">
      <RouterLink
        v-for="a in auctions"
        :key="a.id"
        class="rounded bg-white p-4 shadow hover:shadow-md"
        :to="`/auctions/${a.id}`"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 class="text-lg font-semibold">{{ a.title }}</h2>
            <p class="text-sm text-slate-600">{{ a.description }}</p>
          </div>
          <span class="rounded bg-slate-100 px-2 py-1 text-xs">
            {{ a.isClosed ? "Closed" : "Open" }}
          </span>
        </div>

        <div class="mt-3 flex flex-wrap gap-3 text-sm">
          <div><b>Current:</b> {{ a.currentPrice }}</div>
          <div><b>Step:</b> {{ a.minStep }}</div>
          <div><b>Ends:</b> {{ format(a.endsAt) }}</div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { apiListAuctions } from "../api/auctions.api";

const loading = ref(true);
const auctions = ref<any[]>([]);

function format(s: string) {
  return new Date(s).toLocaleString();
}

onMounted(async () => {
  loading.value = true;
  auctions.value = await apiListAuctions();
  loading.value = false;
});
</script>