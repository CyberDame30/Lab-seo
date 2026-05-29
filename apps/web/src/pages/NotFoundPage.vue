<template>
  <main class="not-found-page">
    <section class="not-found-card">
      <h1>404</h1>
      <p>Сторінку не знайдено</p>
      <RouterLink to="/" class="register-btn">На головну</RouterLink>
    </section>
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>