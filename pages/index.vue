<script setup lang="ts">
definePageMeta({ articleToc: false });

usePageSeo({
  title: 'CMBC 醫橋橋牌教學',
  description: '瀏覽 CMBC 自然制、新手教學與橋牌叫牌練習。',
  robots: 'noindex, follow',
});
</script>

<template>
  <main class="home-links">
    <NuxtLink class="home-link cmbc" to="/cmbc/">CMBC自然制</NuxtLink>
    <NuxtLink class="home-link beginner" to="/beginner/">新手教學</NuxtLink>
    <NuxtLink class="home-link practice" to="/story/">叫牌練習區</NuxtLink>
  </main>
</template>

<style scoped>
.home-links {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  max-width: 1040px;
  margin: 40px auto;
  padding: 0 16px;
}

.home-link {
  display: grid;
  place-items: center;
  min-height: 124px;
  padding: 16px;
  border-radius: 12px;
  color: white;
  font: bold 24px/1.4 "Taipei Sans SC Beta", sans-serif;
  text-align: center;
  text-decoration: none;
}

.home-link:hover {
  filter: brightness(0.9);
}

.home-link:focus-visible {
  outline: 3px solid #222;
  outline-offset: 4px;
}

.cmbc {
  background-color: #245586;
}

.beginner {
  background-color: #21614e;
}

.practice {
  background-color: #8b4530;
}

@media (max-width: 800px) {
  .home-links {
    grid-template-columns: 1fr;
    margin: 24px auto;
  }

  .home-link {
    min-height: 88px;
  }
}
</style>
