<template>
  <main class="info-page">
    <section class="info-hero">
      <span class="info-badge">Про платформу</span>
      <h1>HammerTime Auction</h1>
      <p>
        Онлайн-платформа для проведення аукціонів у реальному часі.
        Користувачі можуть переглядати лоти, робити ставки, відстежувати таймер
        завершення та бачити оновлення ціни без перезавантаження сторінки.
      </p>
    </section>

    <section class="feature-grid">
      <article class="feature-card">
        <span>⚡</span>
        <h3>Real-time ставки</h3>
        <p>Ставки оновлюються миттєво через Socket.IO.</p>
      </article>

      <article class="feature-card">
        <span>🔐</span>
        <h3>JWT авторизація</h3>
        <p>Ролі USER та ADMIN, protected routes і безпечний доступ.</p>
      </article>

      <article class="feature-card">
        <span>🏆</span>
        <h3>Переможець аукціону</h3>
        <p>Після завершення система визначає найвищу ставку.</p>
      </article>

      <article class="feature-card">
        <span>🧾</span>
        <h3>Історія ставок</h3>
        <p>Кожна ставка зберігається у PostgreSQL через Prisma.</p>
      </article>
    </section>
  </main>
</template>