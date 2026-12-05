<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { NFTStatus, type NFT } from '@/typing/game';
import { DEMO_ETH_RATE } from '@/data/nfts';
import { formatMoney } from '@/services/demo/money';

const props = defineProps({
    nft: {
        type: Object as PropType<NFT>,
        required: true
    },
    isOwned: {
        type: Boolean,
        default: false
    }
});

const ethPrice = computed(() => (props.nft.price / DEMO_ETH_RATE).toFixed(3));
</script>

<template>
    <div class="nft-price-card">
        <div class="nft-price-card__block">
            <span class="nft-price-card__name">{{ props.nft.status === NFTStatus.AUCTION ? 'Current bid' : 'Now price' }}</span>
            <div class="nft-price-card__sub-block">
                <strong class="nft-price-card__value">$ {{ formatMoney(props.nft.price) }}</strong>
                <strong class="nft-price-card__value-dollars">(≈ {{ ethPrice }} ETH)</strong>
            </div>
        </div>
        <div v-if="props.isOwned" class="nft-price-card__block">
            <strong class="nft-price-card__name">Status</strong>
            <strong class="nft-price-card__value">In your collection</strong>
        </div>
        <div v-else-if="props.nft.status === NFTStatus.AUCTION" class="nft-price-card__block">
            <strong class="nft-price-card__name">The auction will end</strong>
            <strong class="nft-price-card__value">
                {{ props.nft.endsIn.days }} <span class="small">days</span> {{ props.nft.endsIn.hours }} <span class="small">hours</span> {{ props.nft.endsIn.min }} <span class="small">min</span> 
            </strong>
        </div>
        <div v-else class="nft-price-card__block">
            <strong class="nft-price-card__name">Sale type</strong>
            <strong class="nft-price-card__value">Buy now</strong>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.nft-price-card {
    border: 2px solid;
    border-image-source: linear-gradient(95.58deg, #FFFFFF -5.3%, rgba(255, 255, 255, 0) 117.6%) 30;
    border-radius: 21px;
    padding: 3.42rem;
    width: 100%;

    display: flex;
    flex-flow: row;
    gap: 4.71rem;

    &__block {
        display: flex;
        flex-flow: column;
        gap: 0.42rem;
    }
    &__sub-block {
        display: flex;
        flex-flow: row;
        align-items: baseline;
        gap: 1.71rem;
    }
    &__name {
        font-weight: 400;
        font-size: 1.71rem;
        line-height: 85%;
    }
    &__value {
        font-weight: 700;
        font-size: 5rem !important;

        color: var(--color-yellow);

        .small {
            font-size: 3rem !important;
        }
    }
    &__value-dollars {
        font-weight: 700;
        font-size: 2.05rem;
        line-height: 85%;
        color: var(--color-yellow);
    }

}
</style>