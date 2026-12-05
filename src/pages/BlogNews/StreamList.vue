<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import Switcher from '@/components/Singular/blognews/Switcher.vue';
import RelatedVideo from '@/components/Reusable/RelatedVideo.vue';
import CommentCard from '@/components/Reusable/CommentCard.vue';
import TopicUser from '@/components/Reusable/TopicUser.vue';
import { useYoutubeStore } from '@/stores/youtube';
import { useBlogNewsStore } from '@/stores/blognews';
import { bloggers, newsPosts } from '@/data/posts';
import { DEFAULT_VIDEO_ID } from '@/data/videos';

const youtubeStore = useYoutubeStore();
const { activeBroadcastid, broadcastNames } = storeToRefs(useBlogNewsStore());

// RECORDINGS OF THE CHOSEN TOPIC
const amount = ref(3);
const videos = computed(() => youtubeStore.getIdsByTopic(broadcastNames.value[activeBroadcastid.value] ?? ''));
watch(activeBroadcastid, () => amount.value = 3);

const contentLeft = ref('');
const title = ref<HTMLElement | null>(null);
const content = ref<HTMLElement | null>(null);
const switcher = ref<HTMLElement | null>(null);

const data = reactive({
    screenWidth: 0,
});

const countBannerWidth = () => {
    data.screenWidth = window.innerWidth;
    if(title.value) {
        contentLeft.value = title.value.getBoundingClientRect().left + 'px';
    }
};

// HIDE THE FIXED SWITCHER WHEN IT REACHES THE CONTENT
const handleScroll = () => {
    if(!content.value || !switcher.value) return;
    const topDistanceOfContent = content.value.getBoundingClientRect().top;
    const topDistanceOfSwitcher = switcher.value.getBoundingClientRect().top;
    const fontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    switcher.value.style.visibility = topDistanceOfSwitcher < topDistanceOfContent + 11 * fontSize ? 'hidden' : 'visible';
}

let timeout: ReturnType<typeof setTimeout> | undefined;

onMounted(() => {
    countBannerWidth();
    window.addEventListener('resize', countBannerWidth);
    if(window.innerWidth > 850) {
        timeout = setTimeout(handleScroll, 1000);
        window.addEventListener('scroll', handleScroll, { passive: true })
    }
});

onUnmounted(() => {
    clearTimeout(timeout);
    window.removeEventListener('resize', countBannerWidth)
    window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
    <div class="page blog-news-main">
        <img class="blog-news-main__logo mobile"  src="@/assets/img/blognews/mainMoble.png" alt="" />
        <img class="blog-news-main__logo desktop" src="@/assets/img/blognews/mainDesktop.png" alt=""/>
        <div class="blog-news-main__header">
            <h1 class="blog-news-main__title">Webinar</h1>
            <span class="blog-news-main__desc">designers for designers</span>
            <router-link :to="{ name: 'streamPage', params: { id: DEFAULT_VIDEO_ID } }" class="blog-news-main__join">Watch the recording</router-link>
        </div>
        <div class="inner-container">
            <h2 ref="title" class="blog-news-main__live-title">Recorded broadcasts</h2>
            <div ref="content" class="blog-news-main__broadcasts">
                <div ref="switcher" class="blog-news-main__live">
                    <Switcher class="blog-news-main__switcher" />
                </div>
                <div class="blog-news-main__related-videos">
                    <RelatedVideo v-for="id in videos.slice(0, amount)" :key="id" :videoId="id" />
                    <button v-if="amount < videos.length" type="button" class="blog-news-main__see-more mobile" @click="amount = videos.length">({{ videos.length - amount }}) See more videos</button>
                </div>
                <div class="blog-news-main__posts">
                    <div class="blog-news-main__post-list">
                        <h2 class="blog-news-main__posts-title mobile">Posts</h2>
                        <div class="blog-news-main__comments">
                            <CommentCard v-for="post in newsPosts" :key="post.id" :card-id="`post:${post.id}`" :name="post.name" :text="post.text" views="2.4k" />
                        </div>
                    </div>
                    <div class="blog-news-main__topic desktop">
                        <span class="blog-news-main__topic-notif">Here's what we have on the topic</span>
                        <span class="blog-news-main__topic-title">Similar bloggers</span>
                        <div class="blog-news-main__topic-users">
                            <TopicUser v-for="item in bloggers.slice(0, 3)" :key="item.name" image="/img/GameCommentUser.png" :name="item.name" :comment="item.comment"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped> 

.blog-news-main {
    position: relative;
    background-color: #000000;
    padding:  calc(1px * 478 * v-bind('data.screenWidth') / 375) 0 11rem;
    @media (min-width: 850px) {
        background-color: #0A1015;
        padding:  calc(1px * 856 * v-bind('data.screenWidth') / 1920) 0 11rem;
    }
    .inner-container {
        @include width-restriction;
        position: relative;
        z-index: 1000;
        @media only screen and (max-width: 850px) {
            padding: 11rem 0 5rem;
        }
    }
    &__logo {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
    }
    &__header {
        display: flex;
        flex-flow: column;
        align-items: center;
    }
    &__title {
        font-weight: 500;
        font-size: 4.51rem;
        line-height: 85%;
        @media (min-width: 850px) {
            font-size: 2.74rem;
        }
    }
    &__desc {
        font-weight: 400;
        font-size: 2.53rem;
        line-height: 85%;
        margin-top: 1.41rem;
        @media (min-width: 850px) {
            font-size: 1.37rem;
        }
    }
    &__join {
        padding: 1.7rem 3.94rem;
        background-color: var(--color-purple-dark);
        width: fit-content;
        border-radius: 10px;
        margin-top: 2.81rem;
        transition: all 0.3s;
        @media (min-width: 850px) {
            margin-top: 1.11rem;
            padding: 0.68rem 2.4rem;
        }
    }
    &__join:hover {
        background-color: var(--color-purple-light)
    }
    &__broadcasts {
        @media (min-width: 850px) {
            position: relative;
            overflow: hidden;
            padding-left: 27%;
            padding-right: 6.42rem;
            gap: 15.41rem;
            margin-top: 3.42rem;
        }
    }
    &__live-title {
        display: block;
        margin-top: 10.84rem;
        font-weight: 700;
        font-size: 3.38rem;
        line-height: 4.36rem;
        @media (min-width: 1200px) {
            margin-top: 12.84rem;
            font-size: 5.48rem;
            
        }
        @media (min-width: 850px) {
            font-size: 4.48rem;
            margin-left: 6.42rem;
        }
    }
    &__live {
        @media (min-width: 850px) {
            position: fixed;
            bottom: 11rem;
            left: v-bind(contentLeft);
        }
    }
    &__switcher {
        margin-top: 2.81rem;
        @media (min-width: 850px) {
            margin-top: 0;
        }
    }
    &__related-videos {
        display: grid;
        grid-template-columns: repeat(1, 1fr);
        grid-gap: 2.5rem;
        gap: 2.81rem;
        margin-top: 4.65rem;
        @media (min-width: 850px) {
            margin-top: 3.6rem;
            flex-flow: row wrap;
            grid-template-columns: repeat(2, 1fr);
        }
        @media (min-width: 1200px) {
            grid-template-columns: repeat(3, 1fr);
        }
    }
    &__see-more {
        font-weight: 500;
        font-size: 2.81rem;
        line-height: 3.66rem;

        color: var(--color-purple-dark);

        text-align: center;
    }
    &__posts {
        margin-top: 8.45rem;
        @media (min-width: 850px) {
            display: flex;
            flex-flow: row;
            gap: 2.57rem;

            margin-top: 12.84rem;
        }
    }
    &__post-list {
        @media (min-width: 850px) {

            display: flex;
            flex-flow: row;
            justify-content: space-between;
        }
    }
    &__posts-title {
        margin-left: 2.81rem;
        font-weight: 700;
        font-size: 3.38rem;
        line-height: 4.36rem;
    }
    &__comments {
        margin-top: 3.52rem;
        padding: 1px;

        display: flex;
        flex-flow: column;
        gap: 2.11rem;

        @media (min-width: 850px) {
            margin-top: 0;
        }
    }
    &__topic {
        background: linear-gradient(90.33deg, rgba(0, 0, 0, 0.094) 0.24%, rgba(0, 0, 0, 0.049) 94.13%);
        border-radius: 24px;
        padding: 3.42rem 5.4rem 6.25rem 2.57rem;
        border: 1px solid rgba(255, 255, 255, 0.19);
        height: fit-content;

    }
    &__topic-notif {
        font-weight: 400;
        font-size: 1.2rem;
        line-height: 112%;

        letter-spacing: 0.025em;
        opacity: 0.6;

        white-space: nowrap;
    }
    &__topic-title {
        font-weight: 600;
        font-size: 2.05rem;
        line-height: 112%;

        letter-spacing: 0.025em;

        margin-top: 0.85rem;
        display: block;
    }
    &__topic-users {
        margin-top: 2.57rem;

        display: flex;
        flex-flow: column;
        gap: 1.71rem;
    }
}
</style>