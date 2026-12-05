<script setup lang="ts">
import { computed } from 'vue';
import { useYoutubeStore } from '@/stores/youtube';

const props = defineProps({
    videoId: {
        type: String,
        required: true
    }
});

const youtubeStore = useYoutubeStore();

// METADATA OF THIS VIDEO ONLY
const videoInfo = computed(() => youtubeStore.getVideoInfo(props.videoId));

// FROM 18400 TO 18k
const viewCount = computed(()=> {
    const count = videoInfo.value?.viewCount ?? 0;
    if(count > 999999) {
        return Math.round(count / 1000000) + 'm'
    }
    if(count > 999) {
        return Math.round(count / 1000) + 'k'
    }
    return String(count);
});

const publishAt = computed(() => {
    const date = videoInfo.value?.publishAt;
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
});
</script>

<template>
    <router-link v-if="videoInfo" :to="{ name: 'streamPage', params: { id: props.videoId } }" class="game-related-video">
        <div class="game-related-video__video">
            <img class="game-related-video__poster" :src="videoInfo.poster" alt="" />
            <span class="game-related-video__badge">{{ videoInfo.platform }}</span>
        </div>
        <div class="game-related-video__content">
            <img class="game-related-video__img" :src="videoInfo.channelImage" alt="" />
            <div class="game-related-video__info">
                <h3 class="game-related-video__video-name">{{videoInfo.title}}</h3>
                <div class="game-related-video__info-middle">
                    <span class="game-related-video__channel-title">{{videoInfo.channelTitle}}</span>
                    <span class="game-related-video__video-count mobile">{{viewCount}}</span>
                </div>
                <div class="game-related-video__bottom">
                    <span class="game-related-video__video-count">{{viewCount}}&nbsp; views</span>
                    <span class="game-related-video__publish-at">{{publishAt}}</span>
                </div>
            </div>
        </div>
    </router-link>
</template>

<style lang="scss" scoped> 
.game-related-video {
    display: block;
    // background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
    // backdrop-filter: blur(4.5px);
    background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.08) 0.3%, rgba(240, 237, 247, 0.06) 94.13%);
    padding: 2.11rem 3.38rem 3.38rem;
    width: 100%;
    border-radius: 15px;
    border: 1px solid #3A364D;
    cursor: pointer;
    transition: all 0.3s;
    
    @media (min-width: 850px) {
        padding: 3.68rem 0 3rem;
    }
    // &:hover {
    //     transform: scale(1.05);
    // }
    &__video {
        position: relative;
        display: block;
        border-radius: 5px 5px 0px 0px;
        width: 100%;
        border: none;
        aspect-ratio: 420/234;
        overflow: hidden;
    }
    &__poster {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform .3s;
    }
    &:hover &__poster {
        transform: scale(1.04);
    }
    &__badge {
        position: absolute;
        left: 1.2rem;
        bottom: 1.2rem;
        padding: .4rem 1rem;
        border-radius: .6rem;
        font-size: 1.3rem;
        background-color: rgba(0, 0, 0, .6);
    }
    &__content {
        margin-top: 2.81rem;
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
        padding: 0 2.14rem 0;
        @media (min-width: 850px) {
            margin-top: 2.4rem;
        }
    }
    &__img {
        width: 4.22rem;
        height: 4.22rem;
        border-radius: 100%;
    }
    &__info {
        display: flex;
        flex-flow: column;
    }
    &__video-name {
        font-weight: 500;
        font-size: 2.53rem;
        line-height: 85%;

        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;

        @media (min-width: 850px) {
            font-size: 1.71rem;
        }
    }
    &__info-middle {
        margin-top: 1.69rem;
        display: flex;
        flex-flow: row;
        gap: 1.41rem;

        @media (min-width: 850px) {
            margin-top: 0.85rem;
        }
    }
    &__channel-title {
        font-weight: 500;
        font-size: 1.97rem;
        line-height: 85%;
        color: var(--color-grey);
    }
    &__video-count {
        font-weight: 500;
        font-size: 1.97rem;
        line-height: 85%;
        white-space: nowrap;
        color: var(--color-grey);
        @media (min-width: 850px) {
            font-size: 1.37rem;
        }
    }
    &__bottom {
        display: flex;
        flex-flow: row;
        gap: 0.85rem;
        margin-top: 0.85rem;
        align-items: baseline;
    }
    &__publish-at {
        font-weight: 500;
        font-size: 2.25rem;
        line-height: 85%;
        color: var(--color-grey);
        margin-top: 1.12rem;
        @media (min-width: 850px) {
            font-size: 1.37rem;
            margin-top: 0;
        }
    }
}
</style>