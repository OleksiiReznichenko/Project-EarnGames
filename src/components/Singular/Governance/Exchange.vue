<script setup lang="ts">
import { computed, ref } from 'vue';
import Select from '@/components/Reusable/Governance/Select.vue';
import { DEMO_ETH_RATE } from '@/data/nfts';

// ILLUSTRATIVE CONVERTER, NOTHING IS EXCHANGED
const from = ref('ETH');
const amount = ref('1');

const to = computed(() => from.value === 'ETH' ? 'USDT' : 'ETH');
const result = computed(() => {
    const value = Number(amount.value.replace(',', '.'));
    if (!Number.isFinite(value) || value < 0) return '0';
    const rate = DEMO_ETH_RATE / 100;
    return from.value === 'ETH' ? (value * rate).toFixed(2) : (value / rate).toFixed(5);
});

const swap = (): void => {
    from.value = to.value;
};
</script>

<template>
    <div class="exchange">
        <div class="block">
            <Select :name="from" @toggle="swap"/>
            <input class="input" type="text" inputmode="decimal" v-model="amount" :aria-label="`Amount in ${from}`"/>
        </div>
        <div class="main">
            <div class="line-name"></div>
            <button type="button" class="swap" aria-label="Swap currencies" @click="swap">
                <img class="img" src="@/assets/svg/exchange.svg" alt="" />
            </button>
            <div class="line-input"></div>
        </div>
        <div class="block block-bottom">
            <Select :name="to" :is-open="true" @toggle="swap"/>
            <output class="input" :aria-label="`Amount in ${to}`">{{ result }}</output>
        </div>
        <p class="demo-note note">Illustrative rate, nothing is exchanged.</p>
    </div>
</template>

<style lang="scss" scoped>
.exchange {
    .swap {
        display: flex;
    }

    .note {
        margin: 2rem 3.88rem 0;
    }

    background: rgba(217, 217, 217, 0.1);
    padding: 4.5rem 0;
    border-radius: 10px;
    
    @media (max-width: 850px) {
        padding: 3.38rem 0;
    }

    .block {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 11rem;
        margin-left: 3.88rem;

        @media (max-width: 850px) {
            margin-left: 3.38rem;
            gap: 0;
            justify-content: space-between;
        }
    }
    .input {
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 2.31rem;

        @media (max-width: 850px) {
            line-height: 3.8rem;
        }

        @media only screen and (max-width: 850px) {
            font-size: 17px !important;
        }
    }
    .main {
        margin-top: 2.63rem;
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 1.11rem;

        @media (max-width: 850px) {
            margin-top: 2.81rem;
            gap: 2.25rem;
        }
    }
    .line-name {
        border-top: 2px solid rgba(255, 255, 255, 0.25);

        width: 18%;

        @media (max-width: 850px) {
            width: 26%;
        }
    }
    .img {}

    .line-input {
        border-top: 2px solid rgba(255, 255, 255, 0.25);
        width: 100%;
    }
    .block-bottom {
        margin-top: 2.51rem;

        @media (max-width: 850px) {
            margin-top: 2.81rem;
        }
    }
}
</style>