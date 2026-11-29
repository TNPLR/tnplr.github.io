<template>
<article ref="Article">
    <div><h2>Precision 1!C</h2>
    <p>本文參考《中華精準制》及Enhanced Precision書籍，準備一個以自然叫品為基礎的1!C後續。</p>
    <div><h3>首次答叫</h3>
        <table class="bidtable">
            <tbody>
                <tr>
                    <th>1!C</th>
                    <th>16點以上非平均牌或17點以上平均牌形，不含19-20平均牌形。</th>
                </tr>
                <tr>
                    <td>1!D!</td>
                    <td>0-7</td>
                </tr>
            </tbody>
        </table>
    </div>
</div>
</article>
</template>

<script setup lang="ts">
import replaceSuitSigns from '~/modules/replaceSuitSigns';
import genTOC from '~/modules/genTOC';
import type { TocElement } from '~/type/type';

const article = useTemplateRef<HTMLElement>('Article');
const toc = useState<TocElement[]>('toc');

const topic = useState<string>('topic');

usePageSeo({
  title: '精準制：梅花開叫與後續',
  description: '精準制的一梅花開叫及自然叫品後續約定草稿。',
  robots: 'noindex, follow',
});

onMounted(() => {
  if (article.value !== null) {
    replaceSuitSigns(article.value);
  }
  genTOC(toc);
  topic.value = "Precision";
});
</script>
<style scoped>
</style>