<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <RouterLink to="/">
          <img src="/images/logopage.png" alt="HammerTime Auction" class="footer-logo" />
        </RouterLink>

        <p class="footer-text">
          Онлайн-аукціони в реальному часі. Ставки, лоти та перемоги — в одному місці.
        </p>

        <div class="socials">
          <a href="#" class="social-icon" aria-label="Instagram">
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" />
          </a>

          <a href="#" class="social-icon" aria-label="Facebook">
            <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
          </a>
        </div>
      </div>

      <div class="footer-col">
        <h4>Платформа</h4>
        <RouterLink to="/">Аукціони</RouterLink>
        <RouterLink to="/saved">Обране</RouterLink>
        <RouterLink to="/admin/auctions/new">Продати лот</RouterLink>
        <RouterLink to="/rules">Правила торгів</RouterLink>
      </div>

      <div class="footer-col">
        <h4>Допомога</h4>
        <RouterLink to="/help">Як зробити ставку</RouterLink>
        <RouterLink to="/rules">Правила торгів</RouterLink>
        <RouterLink to="/help">Оплата і доставка</RouterLink>
        <RouterLink to="/contact">Підтримка</RouterLink>
      </div>

      <div class="footer-col">
        <h4>Компанія</h4>
        <RouterLink to="/about">Про нас</RouterLink>
        <RouterLink to="/contact">Контакти</RouterLink>
        <RouterLink to="/help">Карта сайту</RouterLink>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>© 2026 HammerTime Auction. Всі права захищені.</span>

      <div class="footer-policy">
        <RouterLink to="/rules">Privacy Policy</RouterLink>
        <RouterLink to="/rules">Terms of Use</RouterLink>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>