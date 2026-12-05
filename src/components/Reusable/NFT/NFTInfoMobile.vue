<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { NFTStatus, type NFT } from '@/typing/game';
import { DEMO_ETH_RATE } from '@/data/nfts';
import { formatMoney } from '@/services/demo/money';

const props = defineProps({
    nft: {
        type: Object as PropType<NFT>,
        required: true
    }
});

const ethPrice = computed(() => (props.nft.price / DEMO_ETH_RATE).toFixed(3));
</script>

<template>
    <div class="nft-info-mobile mobile">
        <img class="nft-info-mobile__img" :src="props.nft.img" :alt="props.nft.name"/>
        <div class="nft-info-mobile__info">
            <span class="nft-info-mobile__price-title">Now price</span>
            <div class="nft-info-mobile__prices">
                <span class="nft-info-mobile__price-eth">$ {{ formatMoney(props.nft.price) }}</span>
                <span class="nft-info-mobile__price-dollars">(≈ {{ ethPrice }} ETH)</span>
            </div>
            <template v-if="props.nft.status === NFTStatus.AUCTION">
                <span class="nft-info-mobile__auction-title">The auction will end</span>
                <span class="nft-info-mobile__auction-exp">
                    {{ props.nft.endsIn.days }} <span class="small">days</span> {{ props.nft.endsIn.hours }} <span class="small">hours</span> {{ props.nft.endsIn.min }} <span class="small">min</span> 
                </span>
            </template>
            <template v-else>
                <span class="nft-info-mobile__auction-title">Sale type</span>
                <span class="nft-info-mobile__auction-exp">Buy now</span>
            </template>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.nft-info-mobile {
    // padding: 0 3.1rem 4.1rem;
    width: 100%;
    border: 2px solid var(--color-white);
    border-radius: 21px;
    &__img {
        width: 100%;
        border-radius: 21px 21px 0 0;
    }
    &__info {
        padding: 3.38rem 3.1rem 4.1rem;
    }
    &__price-title {
        font-weight: 400;
        font-size: 2rem;
        line-height: 85%;
    }
    &__prices {
        margin-top: 0.7rem;
        color: var(--color-yellow);
        font-weight: 700;

        display: flex;
        flex-flow: row;
        gap: 1.41rem;
        align-items: center;

    }
    &__price-eth {
        font-size: 4.2rem !important;
        line-height: 5.63rem;
    }
    &__price-dollars {
        font-size: 2.25rem !important;
        line-height: 85%;
    }
    &__auction-title {
        font-weight: 400;
        font-size: 2.25rem;
        line-height: 85%;
        margin-top: 2.81rem;
        display: block;
    }
    &__auction-exp {
        font-weight: 700;
        font-size: 4.2rem !important;
        line-height: 5.63rem;
        color: var(--color-yellow);
        margin-top: 0.7rem;
        display: block;

        .small {
            font-size: 2.2rem !important;
        }
    }
}
</style>