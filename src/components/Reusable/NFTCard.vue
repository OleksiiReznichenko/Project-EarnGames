<script setup lang="ts">
import { computed, type PropType } from 'vue';
import type { NFT } from '@/typing/game';
import { DEMO_ETH_RATE } from '@/data/nfts';
import { formatMoney } from '@/services/demo/money';
import { useNFTStore } from '@/stores/nft';

const props = defineProps({
    nft: {
        type: Object as PropType<NFT>,
        required: true
    }
});

const nftStore = useNFTStore();
const isOwned = computed(() => nftStore.isOwned(props.nft.id));
const ethPrice = computed(() => (props.nft.price / DEMO_ETH_RATE).toFixed(3));
</script>

<template>
    <router-link :to="{ name: 'NFTItem', params: { id: props.nft.id } }" class="game-nft-card">
        <img class="game-nft-card__img" :src="props.nft.img" :alt="props.nft.name"/>
        <div class="game-nft-card__content">
            <h3 class="game-nft-card__title">{{ props.nft.name }}</h3>
            <p class="game-nft-card__message">{{ props.nft.collection }}, {{ props.nft.status.toLowerCase() }}</p>
            <div class="game-nft-card__bottom-info">
                <span class="game-nft-card__price-title">{{ isOwned ? 'Status' : 'Price' }}</span>
                <div>
                    <span v-if="isOwned" class="game-nft-card__price">In your collection</span>
                    <template v-else-if="props.nft.price">
                        <span class="game-nft-card__price">$ {{ formatMoney(props.nft.price) }}</span>
                        <span class="game-nft-card__price-round">≈ {{ ethPrice }} ETH</span>
                    </template>
                    <span v-else class="game-nft-card__price">Free reward</span>
                </div>
            </div>
        </div>
    </router-link>
</template>

<style lang="scss" scoped> 
.game-nft-card {
    // background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
    // backdrop-filter: blur(4.5px);
    // background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.08) 0.3%, rgba(240, 237, 247, 0.06) 94.13%);
    background-image: var(--gradient-purple);
    border-radius: 15px;
    padding-top: 1.41rem;
    // width: 22.5rem;
    border: 1px solid rgba(255, 255, 255, .1);

    @media only screen and (min-width: 850px) {
        &:hover {
            transform: scale(1.02);
        }
    }
    // @media (min-width: 850px) {
    //     width: 36rem
    // }
    &__img {
        width: 100%;
    }
    &__content {
        padding:1.41rem 2.11rem 2.11rem
    }
    &__title {
        font-weight: 600;
        font-size: 2.53rem;
        line-height: 3.1rem;
        @media (min-width: 850px) {
            font-size: 2.74rem;
        }
    }
    &__message {
        font-weight: 600;
        font-size: 1.69rem;
        line-height: 2.11rem;
        color: #DCB45B;
        @media (min-width: 850px) {
            font-size: 1.54rem;
            margin-top: 0.7rem;
        }
    }
    &__bottom-info {
        display: flex;
        flex-flow: row wrap;
        align-items: baseline;
        gap: 1.41rem;
        justify-content: space-between;
        @media (min-width: 850px) {
            flex-flow: row;
            justify-content: space-between;
            margin-top: 3rem;
        }
    }
    &__price-title {
        display: block;
        font-weight: 600;
        font-size: 1.97rem;
        line-height: 2.39rem;
        color: var(--color-grey);

        margin-top: 2.11rem;
    }
    &__price {
        font-weight: 600;
        font-size: 2.25rem;
        line-height: 2.81rem;
    }
    &__price-round {
        display: block;
        font-weight: 600;
        font-size: 1.97rem;
        line-height: 2.39rem;
        color: var(--color-grey);
    }
}
</style>