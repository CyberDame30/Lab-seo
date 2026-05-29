<template>
  <main class="register-page">
    <section class="register-card">
      <div class="register-header">
        <span class="register-badge">Новий акаунт</span>
        <h1>Реєстрація</h1>
        <p>Створи акаунт, щоб брати участь у live-аукціонах та зберігати обрані лоти.</p>
      </div>

      <form class="register-form" @submit.prevent="submitForm">
        <label>
          <span>E-mail</span>
          <input v-model="form.email" type="email" placeholder="example@gmail.com" required />
        </label>

        <label>
          <span>Контактний телефон</span>
          <input v-model="form.phone" type="tel" placeholder="+380 XX XXX XX XX" required />
        </label>

        <label>
          <span>Пароль</span>
          <input v-model="form.password" type="password" placeholder="Мінімум 6 символів" required />
        </label>

        <label>
          <span>Повторіть пароль</span>
          <input v-model="form.confirmPassword" type="password" placeholder="Введіть пароль ще раз" required />
        </label>

        <label class="checkbox-row">
          <input v-model="form.acceptRules" type="checkbox" />
          <span>
            Я приймаю умови <a href="#">Угоди</a> та підтверджую, що мені виповнилося 18 років.
          </span>
        </label>

        <div class="captcha-box">
          <label>
            <span>Код перевірки</span>
            <input v-model="form.captcha" type="text" placeholder="Введіть код" required />
          </label>

          <div class="captcha-image">99a5</div>
        </div>

        <p v-if="error" class="form-error">{{ error }}</p>

        <button class="register-btn" type="submit" :disabled="loading">
          {{ loading ? "Реєстрація..." : "Зареєструватися" }}
        </button>

        <p class="register-note">
          Натискаючи “Зареєструватися”, ви даєте згоду на обробку персональних даних.
        </p>
      </form>
    </section>

    <section class="learn-more">
      <div class="learn-card">
        <h3>Дізнатися більше</h3>
        <p>Переглянь правила участі, категорії лотів та можливості платформи.</p>
      </div>

      <div class="learn-grid">
        <a href="#" class="learn-item">
          <span>Аукціони</span>
          <b>›</b>
        </a>

        <a href="#" class="learn-item">
          <span>Антикваріат і колекціонування</span>
          <b>›</b>
        </a>

        <a href="#" class="learn-item">
          <span>Електронна торгівля</span>
          <b>›</b>
        </a>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { registerUser } from "../api/auth.api";
import { useAuthStore } from "../stores/auth.store";

const router = useRouter();
const auth = useAuthStore();

const error = ref("");
const loading = ref(false);

const form = reactive({
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  acceptRules: false,
  captcha: ""
});

async function submitForm() {
  error.value = "";

  if (form.password.length < 6) {
    error.value = "Пароль має містити мінімум 6 символів.";
    return;
  }

  if (form.password !== form.confirmPassword) {
    error.value = "Паролі не співпадають.";
    return;
  }

  if (!form.acceptRules) {
    error.value = "Потрібно прийняти умови угоди.";
    return;
  }

  loading.value = true;

  try {
    const result = await registerUser({
      email: form.email,
      password: form.password
    });

    auth.setAuth(result.token, result.user);
    router.push("/");
  } catch (e: any) {
  console.log("REGISTER ERROR:", e);
  console.log("SERVER RESPONSE:", e?.response?.data);

  error.value =
    e?.response?.data?.message ||
    e?.message ||
    "Помилка реєстрації.";
}
}
</script>