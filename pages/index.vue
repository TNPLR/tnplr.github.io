<script setup lang="ts">
definePageMeta({ layout: 'custom' });

usePageSeo({
  title: 'CMBC 醫橋橋牌教學',
  description: '前往 CMBC 自然制橋牌叫牌教學首頁。',
  robots: 'noindex, follow',
});

useHead({
  meta: [{ 'http-equiv': 'refresh', content: '0; url=/cmbc/' }],
});
</script>

<template>
  <main>
    <a href="/cmbc/">前往 CMBC 自然制橋牌教學</a>
  </main>
</template>
