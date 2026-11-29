<script setup lang="ts">
import type { Call } from '~/type/type';
import textAuction from '~/modules/textAuction';
import suitSign from '~/modules/suitSign';

const board_num = defineModel<number>('board_num', {default: 1});
const auction = defineModel<Call[]>('auction', {default: () => []});
const lastBid = defineModel<string>('lastBid', {default: "?"});
const colorLastBid = defineModel<string>('colorLastBid', {default: "#e0fee0"});

const seatHeader = computed(() => {
    const boardIndex = (board_num.value - 1) & 0xF;
    const northSouth = [1, 3, 4, 6, 9, 11, 12, 14].includes(boardIndex);
    const eastWest = [2, 3, 5, 6, 8, 9, 12, 15].includes(boardIndex);
    return [
        {name: "North", vulnerable: northSouth},
        {name: "East", vulnerable: eastWest},
        {name: "South", vulnerable: northSouth},
        {name: "West", vulnerable: eastWest},
    ];
});
</script>

<template>
    <div class="bidding-grid" ref="bidgrid">
        <div class="seat_header" v-for="seat in seatHeader" :key="seat.name" v-bind:style="{ backgroundColor: seat.vulnerable ? 'Tomato' : 'mediumseagreen' }">
            {{ seat.name }}
        </div>
        <div v-for="x in (board_num - 1) & 3"></div>
        <div class="auction_tip" v-for="(bid, index) in auction" v-bind:style="{backgroundColor: bid.explanation === '' ? '#e0fee0' : 'WhiteSmoke', borderColor: bid.alert ? 'red' : '#e0fee0'}" :key="index">
            <span v-html="textAuction(bid.name)">
            </span><span v-if="bid.explanation !== ''" class="auction_tip_text" v-html="suitSign(bid.explanation)"></span>
        </div>
        <div class="auction_tip" v-bind:style="{ 'background-color': colorLastBid }">
            <span v-html="textAuction(lastBid)"></span>
        </div>
    </div>
</template>

<style scoped>
.bidding-grid {
    grid-row: span 3;
    display: grid;
    grid-template-columns: 25% 25% 25% 25%;
    background-color: #e0fee0;
    border-radius: 5px;
}
.bidding-grid > div {
    text-align: center;
    padding: 10px;
    font-family: "Taipei Sans SC Beta", 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-weight: bold;
}
.bidding-grid > .seat_header {
    color: white;
    font-variant: small-caps;
}
.auction_tip {
    position: relative;
    display: inline-block;
    border-radius: 3px;
    border-style: solid;
    border-width: 3px;
    border-color: #e0fee0;
    margin: 2px
}

.auction_tip .auction_tip_text {
    visibility: hidden;
    width: max-content;
    max-width: 400px;
    top: 70%;
    background-color: lemonchiffon;
    color: black;
    text-align: left;
    padding: 5px 5px;
    border-radius: 6px;
    position: absolute;
    z-index: 1;
}

.auction_tip:hover .auction_tip_text {
    visibility: visible;
}
</style>