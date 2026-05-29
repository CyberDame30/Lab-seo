<template>
  <main class="info-page">
    <section class="info-hero">
      <span class="info-badge">Допомога</span>
      <h1>Як користуватися платформою?</h1>
      <p>Коротка інструкція для покупців, продавців та адміністратора.</p>
    </section>

    <section class="faq-list">
      <details open>
        <summary>Як зробити ставку?</summary>
        <p>Увійдіть в акаунт, відкрийте сторінку лота, введіть суму не менше поточної ціни + мінімального кроку та натисніть “Зробити ставку”.</p>
      </details>

      <details>
        <summary>Як створити аукціон?</summary>
        <p>Створювати аукціони може тільки користувач з роллю ADMIN через сторінку “Продати”.</p>
      </details>

      <details>
        <summary>Як працює real-time?</summary>
        <p>Коли користувач робить ставку, сервер відправляє подію Socket.IO усім відкритим сторінкам цього лота.</p>
      </details>

      <details>
        <summary>Коли завершується аукціон?</summary>
        <p>Аукціон автоматично закривається після завершення таймера.</p>
      </details>
    </section>
  </main>
</template>