<template>
  <main class="info-page">
    <section class="info-hero">
      <span class="info-badge">Контакти</span>
      <h1>Зв’язатися з підтримкою</h1>
      <p>Маєш питання щодо ставки, лота або акаунта? Напиши нам.</p>
    </section>

    <section class="contact-card">
      <form class="contact-form" @submit.prevent="sent = true">
        <label>
          <span>Ваш email</span>
          <input type="email" placeholder="example@gmail.com" required />
        </label>

        <label>
          <span>Тема</span>
          <input placeholder="Питання щодо лота" required />
        </label>

        <label>
          <span>Повідомлення</span>
          <textarea placeholder="Опишіть проблему..." required></textarea>
        </label>

        <button class="register-btn">Надіслати</button>

        <p v-if="sent" class="success-message">
          Повідомлення надіслано. Дякуємо!
        </p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref } from "vue";

const sent = ref(false);
</script>