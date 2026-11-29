<template>
    <article ref="Article">
        <div><h2>在Takeout doubles後的答叫者及開叫者</h2>
            <div><h3>什麼時候Redouble？</h3>
                <p>Redouble代表10點以上。但並非10點以上都要double，建議是三個情況可以redouble</p>
                <ul>
                    <li>打算要叫某個階層的NT</li>
                    <li>打算要處罰對方</li>
                    <li>打算要支持隊友</li>
                </ul>
            </div>
            <div><h3>高花開叫後遇到的Takeout doubles</h3>
                <p>高花開叫後原則上可以考量幾種牌型，分別敘述如下：</p>
                <p>如果有高花的支持，此時應該可以適當的支持。以紅心為例，支持架構如下：</p>
                <ul>
                    <li>5-10點，三張紅心，2!H</li>
                    <li>5-9點，四張紅心以上，3!H</li>
                    <li>11點以上，三張紅心，XX</li>
                    <li>10點以上，四張以上紅心，2NT</li>
                    <li>12點以上，四張以上紅心，雙跳叫Splinter。</li>
                </ul>
                <p>如果有四張以上黑桃，可以叫出，是迫叫一圈。敵方的double不保證4張黑桃，因此我方還是有可能有黑桃配合的。</p>
                <p>如果有8-10點左右，而想要打2線新花合約的時候，可以簡單叫出，是不迫叫的叫品。</p>
                <p>跳叫新的花色是竄叫的性質。</p>
                <p>叫出1NT是8-10點，而11點以上，沒有支持的牌型則叫XX。</p>
                <table class="bidtable" id="1H-X">
                    <tbody>
                        <tr>
                            <th colspan="2">1!H - (X)</th>
                        </tr>
                        <tr>
                            <td>Pass</td>
                            <td>0-5 點，無特殊牌型可叫。</td>
                        </tr>
                        <tr>
                            <td>XX</td>
                            <td>10+點，任何牌型尋求處罰或隨後描述牌情。</td>
                        </tr>
                        <tr>
                            <td>1!S</td>
                            <td>6+點，4張以上黑桃。迫叫一圈。</td>
                        </tr>
                        <tr>
                            <td>1NT</td>
                            <td>6-9點，平均牌型。不迫叫。</td>
                        </tr>
                        <tr>
                            <td>2!C/2!D</td>
                            <td>6-9點，5張以上長門。不迫叫。</td>
                        </tr>
                        <tr>
                            <td>2!H</td>
                            <td>0-9點，3張以上紅心支持。</td>
                        </tr>
                        <tr>
                            <td>2!S/3!C/3!D</td>
                            <td>跳叫弱牌 (Weak Jump Shift) 竄叫，0-5 點，6張以上長  門。</td>
                        </tr>
                        <tr>
                            <td>2NT!</td>
                            <td>10+點，4張以上紅心支持。邀請以上實力。</td>
                        </tr>
                        <tr>
                            <td>3!H</td>
                            <td>竄叫性的支持，4張以上紅心，0-7。</td>
                        </tr>
                        <tr>
                            <td>3!S!/4!C!/4!D!</td>
                            <td>四張以上的紅心支持，Splinter，顯示單缺，迫叫成局。</td>
                        </tr>
                    </tbody>
                </table>
                <table class="bidtable" id="1S-X">
                    <tbody>
                        <tr>
                            <th colspan="2">1!S - (X)</th>
                        </tr>
                        <tr>
                            <td>Pass</td>
                            <td>0-5 點，無特殊牌型可叫。</td>
                        </tr>
                        <tr>
                            <td>XX</td>
                            <td>11+ 點，任何牌型（包含 11+ 點且有 3 張黑桃支持），尋求處罰或隨後描述牌情。</td>
                        </tr>
                        <tr>
                            <td>1NT</td>
                            <td>8-10 點，平均牌型。</td>
                        </tr>
                        <tr>
                            <td>2!C/2!D/2!H</td>
                            <td>8-10 點，5 張以上長門。不迫叫。</td>
                        </tr>
                        <tr>
                            <td>2!S</td>
                            <td>5-10 點，3 張黑桃支持。</td>
                        </tr>
                        <tr>
                            <td>2NT!</td>
                            <td>10+ 點，4 張以上黑桃支持。邀請以上實力。</td>
                        </tr>
                        <tr>
                            <td>3!C/3!D/3!H</td>
                            <td>跳叫弱牌 (Weak Jump Shift) 竄叫，0-5 點，6 張以上長門。</td>
                        </tr>
                        <tr>
                            <td>3!S</td>
                            <td>5-9 點，4 張以上黑桃支持。竄叫性質。</td>
                        </tr>
                        <tr>
                            <td>4!C!/4!D!/4!H!</td>
                            <td>12+ 點，4 張以上黑桃支持，Splinter，顯示單缺，迫叫成局。</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div><h3>低花的後續</h3>
                <p>低花後續的差異主要在於沒有2NT的支持特約，因為常常會要打無王合約，而有時候由開叫者主打比較好。其他大致類似。</p>
                <table class="bidtable" id="1C-X">
                <tbody>
                    <tr>
                        <th colspan="2">1!C - (X)</th>
                    </tr>
                    <tr>
                        <td>Pass</td>
                        <td>0-7 點，無特殊牌型可叫。</td>
                    </tr>
                    <tr>
                        <td>XX</td>
                        <td>10+ 點，通常表示有實力建立處罰，或後續會轉為尋找合約。</td>
                    </tr>
                    <tr>
                        <td>1!D/1!H/1!S</td>
                        <td>6+ 點，4張以上花色。迫叫一圈。</td>
                    </tr>
                    <tr>
                        <td>1NT</td>
                        <td>8-10 點，平均牌型。不迫叫。</td>
                    </tr>
                    <tr>
                        <td>2!C</td>
                        <td>6-9 點，5張以上梅花支持（支持開叫花色）。</td>
                    </tr>
                    <tr>
                        <td>2!D/2!H/2!S</td>
                        <td>跳叫弱牌 (Weak Jump Shift)竄叫，0-5 點，6張以上長門。</td>
                    </tr>
                    <tr>
                        <td>2NT</td>
                        <td>11-12 點，平均牌型，對 3NT 的邀請叫。</td>
                    </tr>
                    <tr>
                        <td>3!C</td>
                        <td>竄叫性的支持，5張以上梅花，點力極弱。</td>
                    </tr>
                </tbody>
                </table>
                <p>在1!D以後的不同之處在於，2!C是不迫叫的叫品（通常是8-10點的力量，長梅花，建議打梅花合約）。</p>
                <table class="bidtable" id="1D-X">
                <tbody>
                    <tr>
                        <th colspan="2">1!D - (X)</th>
                    </tr>
                    <tr>
                        <td>Pass</td>
                        <td>0-7 點，無特殊牌型可叫。</td>
                    </tr>
                    <tr>
                        <td>XX</td>
                        <td>10+ 點，通常表示有實力建立處罰，或後續會轉為尋找合約。</td>
                    </tr>
                    <tr>
                        <td>1!H/1!S</td>
                        <td>6+ 點，4張以上花色。迫叫一圈。</td>
                    </tr>
                    <tr>
                        <td>1NT</td>
                        <td>8-10 點，平均牌型。不迫叫。</td>
                    </tr>
                    <tr>
                        <td>2!C</td>
                        <td>10+ 點，4張以上梅花。迫叫一圈。</td>
                    </tr>
                    <tr>
                        <td>2!D</td>
                        <td>6-9 點，4張以上方塊支持（支持開叫花色）。</td>
                    </tr>
                    <tr>
                        <td>2!H/2!S/3!C</td>
                        <td>跳叫弱牌 (Weak Jump Shift)竄叫，0-5 點，6張以上長門。</td>
                    </tr>
                    <tr>
                        <td>2NT</td>
                        <td>11-12 點，平均牌型，對 3NT 的邀請叫。</td>
                    </tr>
                    <tr>
                        <td>3!D</td>
                        <td>竄叫性的支持，5張以上方塊，點力極弱。</td>
                    </tr>
                </tbody>
                </table>
            </div>
        </div>
        <div><h2>在Negative doubles後的advancer</h2>
            <div><h3>X是另一門高花</h3>
                <p>這種情況通常發生在(1!C/!D)-1!H/!S-(X)，其中X代表另一門高花。後續基本上不用管那個X，而只是多了一個XX可以使用。XX大部分人沒有約定特定的用途，但我個人的約定是剩下那一門沒有叫過的花色，且在同伴的花色有大牌。</p>
            </div>
        </div>
    </article>
</template>
<script setup>
import replaceSuitSigns from '~/modules/replaceSuitSigns';
import genTOC from '~/modules/genTOC';

const article = useTemplateRef('Article');
const toc = useState('toc');

const topic = useState('topic');

usePageSeo({
  title: '橋牌競叫中的賭倍：技術性與負賭倍',
  description: '比較技術性賭倍與負賭倍，整理開叫者、答叫者及爭叫方同伴的後續叫牌。',
  canonicalPath: '/double_topics/',
});

onMounted(() => {
  replaceSuitSigns(article.value);
  genTOC(toc);
  topic.value = "Tự Nhiên Chế";
});
</script>
<style scoped>

</style>