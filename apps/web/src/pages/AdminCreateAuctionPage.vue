<template>
  <main class="admin-page">
    <section class="admin-card">
      <div class="admin-head">
        <span class="register-badge">ADMIN</span>
        <h1>Створити аукціон</h1>
        <p>Додай новий лот, категорію, стартову ціну, мінімальний крок і дату завершення.</p>
      </div>

      <form class="admin-form" @submit.prevent="submit">
        <label>
          <span>Назва лота</span>
          <input v-model="form.title" placeholder="Наприклад: iPhone 15 Pro" required />
        </label>

        <label>
          <span>Категорія</span>
          <select v-model="form.category" required>
            <option value="Техніка">Техніка</option>
            <option value="Монети">Монети</option>
            <option value="Колекції">Колекції</option>
            <option value="Мистецтво">Мистецтво</option>
            <option value="Антикваріат">Антикваріат</option>
            <option value="Інше">Інше</option>
          </select>
        </label>

        <label>
          <span>Опис</span>
          <textarea v-model="form.description" placeholder="Опис лота"></textarea>
        </label>

        <label>
          <span>Зображення</span>
          <input type="file" accept="image/*" @change="onFileChange" />
        </label>

        <div v-if="previewUrl" class="image-preview">
          <img :src="previewUrl" alt="Preview" />
        </div>

        <label>
          <span>Або URL картинки</span>
          <input v-model="form.imageUrl" placeholder="https://..." />
        </label>

        <div class="admin-form-grid">
          <label>
            <span>Початкова ціна</span>
            <input v-model.number="form.startPrice" type="number" min="1" required />
          </label>

          <label>
            <span>Мінімальний крок</span>
            <input v-model.number="form.minStep" type="number" min="1" required />
          </label>
        </div>

        <label>
          <span>Дата завершення</span>
          <input v-model="form.endsAt" type="datetime-local" required />
        </label>

        <p v-if="error" class="form-error">{{ error }}</p>

        <button class="register-btn" type="submit" :disabled="loading">
          {{ loading ? "Створення..." : "Створити аукціон" }}
        </button>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { createAuction } from "../api/auctions.api";
import { uploadImage } from "../api/uploads.api";

const router = useRouter();

const selectedFile = ref<File | null>(null);
const previewUrl = ref("");
const loading = ref(false);
const error = ref("");

const form = reactive({
  title: "",
  category: "Техніка",
  description: "",
  imageUrl: "",
  startPrice: 100,
  minStep: 10,
  endsAt: ""
});

function onFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0] || null;

  selectedFile.value = file;
  previewUrl.value = file ? URL.createObjectURL(file) : "";
}

async function submit() {
  error.value = "";

  if (!form.endsAt) {
    error.value = "Оберіть дату завершення.";
    return;
  }

  if (new Date(form.endsAt).getTime() <= Date.now()) {
    error.value = "Дата завершення має бути в майбутньому.";
    return;
  }

  loading.value = true;

  try {
    let imageUrl = form.imageUrl;

    if (selectedFile.value) {
      imageUrl = await uploadImage(selectedFile.value);
    }

    const auction = await createAuction({
      title: form.title,
      category: form.category,
      description: form.description,
      imageUrl: imageUrl || undefined,
      startPrice: form.startPrice,
      minStep: form.minStep,
      endsAt: new Date(form.endsAt).toISOString()
    });

    router.push(`/auctions/${auction.id}`);
  } catch (e: any) {
    error.value = e?.response?.data?.message || "Не вдалося створити аукціон.";
  } finally {
    loading.value = false;
  }
}
</script>