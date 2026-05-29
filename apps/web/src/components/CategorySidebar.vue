<template>
  <aside class="sidebar">
    <h3 class="sidebar-title">Дізнатися більше</h3>

    <button
      v-for="category in categories"
      :key="category"
      class="sidebar-item"
      :class="{ active: selectedCategory === category }"
      @click="$emit('select', category)"
    >
      <span>{{ category }}</span>
      <span>›</span>
    </button>
  </aside>
</template>

<script setup lang="ts">
defineProps<{
  categories: string[];
  selectedCategory: string;
}>();

defineEmits<{
  (e: "select", value: string): void;
}>();
</script>