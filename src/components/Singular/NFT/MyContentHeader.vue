<script setup lang="ts">
import { computed, type PropType } from 'vue';
import type { NFT } from '@/typing/game';
import { useDemoStore } from '@/stores/demo';
import { useBaseStore } from '@/stores/index';
import HeartIcon from '@/components/Reusable/HeartIcon.vue';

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

const demoStore = useDemoStore();
const baseStore = useBaseStore();

const likeKey = computed(() => `favorite:${props.nft.id}`);
const isFavorite = computed(() => demoStore.isLiked(likeKey.value));

// COPY THE LINK OF THIS PAGE
const share = async (): Promise<void> => {
    try {
        await navigator.clipboard.writeText(window.location.href);
        baseStore.notify('Link copied', 'The link to this item is in your clipboard.');
    } catch {
        baseStore.notify('Share', 'The link could not be copied in this browser.', true);
    }
};
</script>

<template>
    <div class="my-content-header">
        <div class="my-content-header__bg" ></div>
        <div class="my-content-header__header">
            <img class="my-content-header__user-img" src="@/assets/img/nft/myMarketUser.png" alt="" />
            <span class="my-content-header__username">{{ props.owner }}</span>
        </div>
        <div class="my-content-header__bottom">
            <h1 class="my-content-header__name">{{ props.nft.name }}</h1>
            <div class="my-content-header__actions">
                <button type="button" class="my-content-header__send mobile" aria-label="Copy link" @click="share">
                    <img src="@/assets/svg/nft/send.svg" alt=""/>
                </button>
                <div class="my-content-header__watched">
                    <img src="@/assets/svg/nft/eye.svg" alt=""/>
                    <span class="my-content-header__actions-text">{{ props.nft.views }} views</span>
                </div>
                <button type="button" class="my-content-header__likes" :aria-pressed="isFavorite" @click="demoStore.toggleLike(likeKey)">
                    <HeartIcon :filled="isFavorite" />
                    <span class="my-content-header__actions-text">{{ props.nft.favorites + (isFavorite ? 1 : 0) }} favorites</span>
                </button>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.my-content-header {
    &__header {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 1.2rem;
    }
    &__user-img {
        width: 2.75rem;
        height: 2.75rem;
        border-radius: 40rem;
    }
    &__username {
        font-weight: 400;
        font-size: 1.8rem;
        line-height: 85%;
        color: var(--color-white)
    }
    &__name {
        font-weight: 700;
        font-size: 4.5rem;
        line-height: 5.63rem;

        margin-top: 1.41rem;
    }
    &__bottom {
        display: flex;
        flex-flow: column;
        @media (min-width: 850px) {
            flex-flow: row;
            gap: 2.14rem;
        }
    }
    &__actions {
        display: flex;
        flex-flow: row;
        gap: 2.11rem;
        margin-top: 2.11rem;
    }
    &__send {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 10px;
        padding: 0.7rem 2.4rem;
    }
    &__watched {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
        align-items: center;
    }
    &__actions-text {
        font-weight: 400;
        font-size:1.8rem;
        line-height: 85%;
    }
    &__likes {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
        align-items: center;
    }
}
</style>