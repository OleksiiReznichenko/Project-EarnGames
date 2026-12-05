<script setup lang="ts">
import type { PropType } from 'vue';
import type { NFT } from '@/typing/game';
import CharacteristicCard from '@/components/Reusable/NFT/CharacteristicCard.vue';
import Details from '@/components/Reusable/NFT/Details.vue';

const props = defineProps({
    nft: {
        type: Object as PropType<NFT>,
        required: true
    },
    owner: {
        type: String,
        required: true
    }
});
</script>

<template>
    <div class="nft-info-desktop">
        <img :src="props.nft.img" :alt="props.nft.name" class="nft-info-desktop__img">
        <div class="nft-info-desktop__content">
            <p class="nft-info-desktop__desc">{{ props.nft.description }}</p>
            <div class="toggle-container nft-info-desktop__characteristic">
                <div class="title-container">
                    <h3 class="title">Characteristic</h3>
                    <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                </div>
                <div class="description-responsive-container">
                    <div class="nft-info-desktop__characteristic-content">
                        <CharacteristicCard v-for="item in props.nft.characteristics" :key="item.name" :name="item.name" :value="item.value" :percent="Number(item.percent.toFixed(2))"/>
                    </div>
                </div>
            </div>
            <div class="toggle-container nft-info-desktop__details">
                <div class="title-container">
                    <h3 class="title">Details</h3>
                    <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                </div>
                <div class="description-responsive-container">
                    <Details :nft="props.nft" :owner="props.owner" />
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.nft-info-desktop {
    background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, .1);
    /* Note: backdrop-filter has minimal browser support */

    border-radius: 15px;
    padding: 5.63rem 0 5.07rem;
    max-width: 45rem;

    min-width: 31%;

    .toggle-container {
        
        .title {
            font-weight: 500;
            font-size: 2.3rem;
        }

        .description-container {
            padding-top: 1rem;
        }

        .arrow {
            width: 1.25rem;
            transform: rotate(-180deg);
        }
    }

    &__img {
        width: 100%;
    }
    &__desc {
        font-weight: 400;
        font-size: 1.71rem;
        line-height: 140.5%;
    }
    &__content {
        padding: 3.1rem;
    }
    &__characteristic {
        margin-top: 3.42rem;
    }
    &__characteristic-content {
        display: flex;
        flex-flow: row wrap;
        gap: 2.56rem;
    }
    &__details {
        margin-top: 3.42rem;
    }
}
</style>