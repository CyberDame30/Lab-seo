<template>
  <div>
    <AppHeader
      :search="search"
      :selected-category="selectedCategory"
      :categories="categories"
      @update:search="search = $event"
      @update:selectedCategory="selectedCategory = $event"
    />

    <router-view />

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import AppHeader from "../components/AppHeader.vue";
import AppFooter from "../components/AppFooter.vue";

const search = ref("");
const selectedCategory = ref("Усі категорії");

const categories = [
  "Усі категорії",
  "Монети",
  "Банкноти",
  "Нагороди",
  "Значки",
  "Символіка",
  "Колекції"
];
</script>