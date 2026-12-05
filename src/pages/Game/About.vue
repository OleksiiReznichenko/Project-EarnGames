<script setup lang="ts">
import { computed, ref, type PropType } from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '@/stores/game';
import { useSlideFunctionsStore } from '@/stores/slideFunctions';
import { useYoutubeStore } from '@/stores/youtube';
import { getGameFAQ } from '@/data/games';
import type { Game } from '@/typing/game';
import FAQ from '@/components/Reusable/game/FAQ.vue';
import GameBaseButton from '@/components/Reusable/game/BaseButton.vue';
import NFTCard from '@/components/Reusable/NFTCard.vue';
import RelatedVideo from '@/components/Reusable/RelatedVideo.vue';

const props = defineProps({
    game: {
        type: Object as PropType<Game>,
        required: true
    }
});

const slideFunctionsStore = useSlideFunctionsStore();
const gameStore = useGameStore();
const { NFTTypes } = storeToRefs(gameStore);
const youtubeStore = useYoutubeStore();

const faq = computed(() => getGameFAQ(props.game));
const nfts = computed(() => gameStore.getGameNFTs(props.game.id));

// INTRODUCTION VIDEO AND RELATED RECORDINGS
const introVideoId = computed(() => youtubeStore.ids[0] ?? '');
const introVideo = computed(() => youtubeStore.getVideoInfo(introVideoId.value));
const relatedAmount = ref(3);
const relatedVideos = computed(() => youtubeStore.ids.slice(1, 1 + relatedAmount.value));

// TOGGLE EVENT
const toggleEvent = (event: Event): void => {
    const target = event.target as HTMLElement;
    const parent = target?.closest('.toggle-container');
    const titleContainer = target?.closest('.title-container');
    const descriptionContainer = parent?.querySelector('.description-container') as HTMLElement;

    if (titleContainer && parent && descriptionContainer && !parent.classList.contains('animating')) {
        const arrow = parent?.querySelector('.arrow');
        let timeoutTime = 700;

        slideFunctionsStore.slideToggle(descriptionContainer, 700);
        titleContainer.setAttribute('aria-expanded', String(titleContainer.getAttribute('aria-expanded') !== 'true'));

        if (arrow){
            arrow.classList.toggle('arrow-active');
        }

        parent.classList.add('animating');

        setTimeout(() => {
            parent.classList.remove('animating');
        }, timeoutTime);
    }
};
</script>

<template>
    <div class="page page-game-about">
        <div class="page-game-about__initial-info">
            <h2 class="page-game-about__title">Before you start</h2>
            <div class="page-game-about__content">
                <router-link
                    v-if="introVideo"
                    :to="{ name: 'streamPage', params: { id: introVideoId } }"
                    class="page-game-about__video"
                    :aria-label="`Watch ${introVideo.title}`"
                >
                    <img class="page-game-about__poster" :src="introVideo.poster" alt="" />
                    <span class="page-game-about__poster-text">{{ introVideo.title }}</span>
                </router-link>
                <div @click="toggleEvent" class="page-game-about__faq">
                    <FAQ v-for="(item, index) in faq" :key="item.question" :question="item.question" :answer="item.answer" :index="index"/>
                </div>
            </div>
        </div>
        <div class="page-game-about__NFT">
            <h2 class="page-game-about__nft-name">{{ props.game.title }} NFT Assets</h2>
            <div class="page-game-about__nft-types">
                <GameBaseButton v-for="item in NFTTypes" :key="item" :name="item">{{item}}</GameBaseButton>
            </div>
            <div class="page-game-about__nft-list">
                <NFTCard v-for="item in nfts" :key="item.id" :nft="item"/>
            </div>
            <div class="page-game-about__load-more">
                <router-link to="/NFTMarket" class="btn-white">See more</router-link>
            </div>
        </div>
        <h2 class="page-game-about__related-videos-title">Related recordings</h2>
        <div class="page-game-about__related-videos-container">
            <div class="page-game-about__related-videos">
                <RelatedVideo v-for="id in relatedVideos" :key="id" :videoId="id" />
            </div>
        </div>
        <div v-if="relatedAmount < youtubeStore.ids.length - 1" class="page-game-about__load-more">
            <button type="button" class="btn-white" @click="relatedAmount += 3">See more</button>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.page-game-about {
    
    &__title,
    &__nft-name {
        font-weight: 600;
        font-size: 3.4rem;
    }
    &__initial-info {
        display: flex;
        flex-flow: column;
        gap: 4.22rem;
    }
    &__content {
        display: flex;
        flex-flow: column;
        gap: 4.22rem;
        @media (min-width: 850px) {
            flex-flow: row;
        }
    }
    &__video {
        position: relative;
        display: block;
        width: 100%;
        height: 35rem;
        background: rgba(12, 9, 24, 0.2);
        border-radius: 2.11rem;
        @media (min-width: 850px) {
            width: 50%;
        }
    }
    &__poster {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: inherit;
    }
    &__poster-text {
        position: absolute;
        left: 2rem;
        bottom: 2rem;
        right: 2rem;
        font-weight: 600;
        font-size: 2rem;
        text-shadow: 0 0 1rem rgba(0, 0, 0, .6);
    }
    &__faq {
        display: flex;
        flex-flow: column;
        gap: 1.41rem;

        @media (min-width: 850px) {
            width: 50%;
        }
    }
    &__NFT {
        margin-top: 6rem;
    }
    &__nft-types {
        display: flex;
        flex-flow: row wrap;
        gap: 1.41rem;
        margin-top: 4rem;
    }
    &__nft-list {
        // display: flex;
        // flex-flow: row wrap;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        // gap: 1.12rem;
        margin-top: 3.52rem;
        gap: 2rem;
        @media (min-width: 850px) {
            gap: 2.56rem;
        }
        @media only screen and (max-width: 850px) {
            grid-template-columns: repeat(2, 1fr);
        }
    }
    &__load-more {
        display: flex;
        justify-content: center;
        margin-top: 2.81rem;
    }
    &__related-videos-title {
        font-weight: 600;
        font-size: 3.52rem;
        line-height: 5.5rem;
        display: block;
        margin-top: 5.63rem;
    }
    &__related-videos-container {
        margin-top: 4.22rem;
    }
    &__related-videos {
        // padding: 0 -3.38rem;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 2rem;
        @media (min-width: 850px) {
            gap: 2.56rem;
        }

        @media only screen and (max-width: 850px) {
            grid-template-columns: repeat(2, 1fr);
        }

        @media only screen and (max-width: 750px) {
            grid-template-columns: repeat(1, 1fr);
        }
    }
}
</style>