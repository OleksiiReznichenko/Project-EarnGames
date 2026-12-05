<script setup lang="ts">
import { computed } from 'vue';
import { DEMO_ETH_RATE } from '@/data/nfts';
import { parseMoney } from '@/services/demo/money';

const model = defineModel<string>({ default: '' });

// APPROXIMATE VALUE IN ETH, ILLUSTRATIVE ONLY
const ethValue = computed(() => {
    const cents = parseMoney(model.value);
    return cents === null ? '0.000' : (cents / DEMO_ETH_RATE).toFixed(3);
});
</script>

<template>
    <div class="nft-offer-select">
        <img class="nft-offer-select__img"  src="@/assets/svg/dollar.svg" alt=""/>
        <span class="nft-offer-select__crypto">USD</span>
        <div class="nft-offer-select__line"></div>
        <input class="nft-offer-select__value" v-model="model" placeholder="Amount" type="text" inputmode="decimal" aria-label="Offer amount in demo dollars"/>
        <span class="nft-offer-select__currency desktop">≈ {{ ethValue }} ETH</span>
    </div>
</template>

<style lang="scss" scoped> 

.nft-offer-select {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 15px;
    padding: 1rem 2.1rem;
    display: flex;
    flex-flow: row;
    align-items: center;
    &__img {
        width: 1.71rem;
        height: 1.71rem;
    }
    &__crypto {
        display: block;
        margin-left: 0.85rem;

        font-weight: 600;
        font-size: 1.37rem;
        line-height: 85%;
    }
    &__arrow {
        width: 1.72rem;
        height: 1.48rem;
        margin-left: 1.28rem;
    }
    &__line {
        border-left: 1px solid rgba(255, 255, 255, 0.1);
        height: 2.82rem;
        margin-left: 1.54rem;
    }
    &__value {
        margin-left: 1.33rem;

        font-weight: 600;
        font-size: 1.37rem;
        line-height: 85%;
    }
    &__currency {
        font-weight: 600;
        font-size: 1.37rem;
        line-height: 85%;
        white-space: nowrap;

        opacity: 0.6;
    }
}
</style>