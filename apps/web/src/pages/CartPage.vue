<template>
  <main class="cart-page">
    <section class="cart-shell">
      <div class="cart-head">
        <div>
          <span class="register-badge">Кошик</span>
          <h1>Ваші лоти</h1>
          <p>Перегляньте вибрані лоти перед оформленням.</p>
        </div>

        <button
          v-if="cart.items.length"
          class="cart-clear-btn"
          type="button"
          @click="cart.clear"
        >
          Очистити кошик
        </button>
      </div>

      <div v-if="cart.items.length === 0" class="cart-empty">
        <h2>Кошик порожній</h2>
        <p>Додайте лоти з каталогу або сторінки аукціону.</p>
        <RouterLink to="/" class="register-btn">Перейти до аукціонів</RouterLink>
      </div>

      <div v-else class="cart-layout">
        <div class="cart-list">
          <article
            v-for="item in cart.items"
            :key="item.id"
            class="cart-item"
          >
            <img
              :src="item.imageUrl || fallbackImage"
              :alt="item.title"
            />

            <div class="cart-item-info">
              <RouterLink :to="`/auctions/${item.id}`">
                {{ item.title }}
              </RouterLink>

              <span>{{ item.category || "Без категорії" }}</span>

              <p>
                Поточна ціна:
                <strong>{{ item.currentPrice.toLocaleString() }} грн.</strong>
              </p>
            </div>

            <button
              class="cart-remove-btn"
              type="button"
              @click="cart.remove(item.id)"
            >
              Видалити
            </button>
          </article>
        </div>

        <aside class="cart-summary">
          <h2>Оформлення</h2>

          <div class="summary-row">
            <span>Кількість лотів</span>
            <strong>{{ cart.count }}</strong>
          </div>

          <div class="summary-row">
            <span>Сума лотів</span>
            <strong>{{ cart.total.toLocaleString() }} грн.</strong>
          </div>

          <div class="summary-row">
            <span>Доставка</span>
            <strong>80 грн.</strong>
          </div>

          <div class="summary-total">
            <span>Разом</span>
            <strong>{{ (cart.total + 80).toLocaleString() }} грн.</strong>
          </div>

          <form class="cart-checkout-form" @submit.prevent="checkout">
            <label>
              <span>ПІБ</span>
              <input v-model="form.fullName" required placeholder="Іваненко Іван" />
            </label>

            <label>
              <span>Телефон</span>
              <input v-model="form.phone" required placeholder="+380 XX XXX XX XX" />
            </label>

            <label>
              <span>Адреса доставки</span>
              <input v-model="form.address" required placeholder="Місто, відділення пошти" />
            </label>

            <label>
              <span>Оплата</span>
              <select v-model="form.payment">
                <option value="card">Карткою</option>
                <option value="cash">Післяплата</option>
                <option value="bank">Банківський переказ</option>
              </select>
            </label>

            <button class="register-btn" type="submit">
              Оформити замовлення
            </button>

            <p v-if="success" class="success-message">
              Замовлення оформлено для демо. Дані збережено.
            </p>
          </form>
        </aside>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { RouterLink } from "vue-router";
import { useCartStore } from "../stores/cart.store";

const cart = useCartStore();
const success = ref(false);

const fallbackImage =
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80";

const form = reactive({
  fullName: "",
  phone: "",
  address: "",
  payment: "card"
});

function checkout() {
  localStorage.setItem(
    "cartCheckout",
    JSON.stringify({
      items: cart.items,
      total: cart.total + 80,
      form
    })
  );

  success.value = true;

  setTimeout(() => {
    success.value = false;
  }, 1800);
}
</script>