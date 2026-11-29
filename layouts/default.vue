<script setup lang="ts">
import type { TocElement } from "~/type/type";

const topbuttonshow = ref(false);
const tocExpanded = ref(true);

const toc = useState<TocElement[]>('toc', () => []);
const router = useRouter();
const showArticleToc = computed(() => router.currentRoute.value.meta.articleToc !== false);

// Clear the previous article's headings before the new page mounts.
watch(() => router.currentRoute.value.path, () => {
  toc.value = [];
}, { flush: 'sync' });

function goToTop() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

function scrollCheck() {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    topbuttonshow.value = true
  } else {
    topbuttonshow.value = false;
  }
}

onMounted(() => {
  if (import.meta.client) {
    window.addEventListener("scroll", scrollCheck);
  }
});

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener("scroll", scrollCheck);
  }
});

</script>

<template>
  <header>
    <h1 class="topic"><NuxtLink to="/">CMBC 醫橋橋牌教學</NuxtLink></h1>
  </header>
  <button id="topbutton" v-on:click="goToTop" v-show="topbuttonshow"><img style="width: 28px;" src="/arrow_upward.svg" alt="up arrow"></button>
  <div>
        <ul id="horizontal-nav">
            <li v-if="showArticleToc" class="toc-toggle-item">
                <button
                    type="button"
                    class="toc-toggle"
                    :aria-label="tocExpanded ? '隱藏目錄' : '顯示目錄'"
                    :title="tocExpanded ? '隱藏目錄' : '顯示目錄'"
                    :aria-expanded="tocExpanded"
                    aria-controls="article-toc"
                    @click="tocExpanded = !tocExpanded"
                >
                    <span aria-hidden="true" class="toc-toggle-icon"><span></span><span></span><span></span></span>
                </button>
            </li>
            <li class="dropdown">
                <a href="javascript:void(0)" class="dropbtn">Relay制度</a>
                <div class="dropdown-content">
                    <NuxtLink to="/relay/">未受競叫叫牌</NuxtLink>
                    <NuxtLink to="/relay/interference/">競叫</NuxtLink>
                    <NuxtLink to="/relay/defense/">防禦叫牌</NuxtLink>
                    <NuxtLink to="/signal/">防禦信號</NuxtLink>
                </div>
            </li>
            <li class="dropdown">
                <a href="javascript:void(0)" class="dropbtn">自然制</a>
                <div class="dropdown-content">
                    <NuxtLink to="/beginner/">新手教學</NuxtLink>
                    <NuxtLink to="/cmbc/">CMBC自然制</NuxtLink>
                    <NuxtLink to="/natural/">特殊自然制</NuxtLink>
                </div>
            </li>
            <li class="dropdown">
                <a href="javascript:void(0)" class="dropbtn">競叫主題</a>
                <div class="dropdown-content">
                    <NuxtLink to="/double_topics/">有關於Double</NuxtLink>
                    <NuxtLink to="/lebensohl/">Lebensohl</NuxtLink>
                </div>
            </li>
            <li><NuxtLink to="/story/">練習區</NuxtLink></li>
        </ul>
    </div>
  <section v-if="showArticleToc" :class="{ 'toc-collapsed': !tocExpanded }">
    <nav v-show="tocExpanded" id="article-toc" class="article-toc" aria-label="文章目錄">
      <div id="article-toc-list">
        <ul ref="tocList">
          <a v-for="x in toc" :class="x.class" :href="'#'+x.name">{{ x.text }}</a>
        </ul>
      </div>
    </nav>
    <slot />
  </section>
  <slot v-else />
  <footer>
    僅供非商業橋牌教學使用。2024年製作。
  </footer>
</template>
