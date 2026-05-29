<template>
  <main class="register-page">
    <section class="register-card login-card-modern">
      <div class="register-header">
        <span class="register-badge">Вхід</span>

        <h1>Увійти</h1>

        <p>
          Увійдіть у свій акаунт для участі в live-аукціонах
          та керування ставками.
        </p>
      </div>

      <form class="register-form" @submit.prevent="submitForm">
        <label class="form-group">
          <span>E-mail</span>

          <input
            v-model="form.email"
            type="email"
            placeholder="example@gmail.com"
            required
          />
        </label>

        <label class="form-group">
          <span>Пароль</span>

          <input
            v-model="form.password"
            type="password"
            placeholder="Введіть пароль"
            required
          />
        </label>

        <div class="login-links">
          <RouterLink to="#" class="forgot-password">
            Забули пароль?
          </RouterLink>
        </div>

        <p v-if="error" class="form-error">
          {{ error }}
        </p>

        <div class="auth-buttons">
          <button
            class="register-btn"
            type="submit"
            :disabled="loading"
          >
            {{ loading ? "Вхід..." : "Увійти" }}
          </button>

          <RouterLink to="/register" class="secondary-btn">
            Реєстрація
          </RouterLink>
        </div>

        <div class="social-auth">
          <p>Увійти за допомогою</p>

          <button class="google-auth-btn" type="button">
            <span>G</span>
          </button>
        </div>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";

import { loginUser } from "../api/auth.api";
import { useAuthStore } from "../stores/auth.store";

const router = useRouter();
const auth = useAuthStore();

const loading = ref(false);
const error = ref("");

const form = reactive({
  email: "",
  password: ""
});

async function submitForm() {
  error.value = "";
  loading.value = true;

  try {
    const result = await loginUser({
      email: form.email,
      password: form.password
    });

    auth.setAuth(result.token, result.user);

    router.push("/");
  } catch (e: any) {
    error.value =
      e?.response?.data?.message ||
      "Невірний email або пароль.";
  } finally {
    loading.value = false;
  }
}
</script>