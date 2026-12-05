<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Rating from '@/components/Reusable/Rating.vue';
import Chat from '@/components/Singular/blognews/Chat.vue';
import EmojisPicker from '@/components/Reusable/EmojisPicker.vue';
import { useYoutubeStore } from '@/stores/youtube';
import { useCommentsStore } from '@/stores/comments';
import { useDemoStore } from '@/stores/demo';
import { useBaseStore } from '@/stores/index';
import { DEFAULT_VIDEO_ID } from '@/data/videos';

const route = useRoute();
const router = useRouter();
const youtubeStore = useYoutubeStore();
const commentsStore = useCommentsStore();
const demoStore = useDemoStore();
const baseStore = useBaseStore();

// THE RECORDING FROM THE URL
const videoId = computed(() => typeof route.params.id === 'string' && route.params.id ? route.params.id : DEFAULT_VIDEO_ID);
const videoInfo = computed(() => youtubeStore.getVideoInfo(videoId.value));
const publishAt = computed(() => videoInfo.value ? new Date(videoInfo.value.publishAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '');

const messages = computed(() => commentsStore.getMessages(videoId.value));

// REACTIONS AND FOLLOWING ARE STORED LOCALLY
const likeKey = computed(() => `video-like:${videoId.value}`);
const dislikeKey = computed(() => `video-dislike:${videoId.value}`);
const followKey = computed(() => `follow:${videoInfo.value?.channelTitle}`);

const react = (key: string, opposite: string): void => {
    if (demoStore.isLiked(opposite)) demoStore.toggleLike(opposite);
    demoStore.toggleLike(key);
};

const isChatMobileOpen = ref(false);
const text = ref('');
const chat = ref<HTMLElement | null>(null);
const started = ref<HTMLElement | null>(null);
const chatDesktop = ref<HTMLElement | null>(null);

const openChatMobile = () => {
    isChatMobileOpen.value = true;
}

const closeChatMobile = () => {
    isChatMobileOpen.value = false;
}

const toDonate = () => {
    router.push({ name: 'donate', query: { to: videoInfo.value?.channelTitle } });
}

const emojiPicked = (emoji: string): void => {
    text.value = text.value + emoji
}

const scrollChat = async (): Promise<void> => {
    await nextTick();
    if (chat.value) chat.value.scrollTop = chat.value.scrollHeight;
};

const send = (): void => {
    const result = commentsStore.addMessage(videoId.value, text.value);
    if (!result.ok) {
        baseStore.notify('Chat', result.message, true);
        return;
    }
    text.value = '';
    scrollChat();
};

watch(() => messages.value.length, scrollChat);

onMounted(() => {
    scrollChat();
    if (started.value && chatDesktop.value) {
        chatDesktop.value.style.height = started.value.getBoundingClientRect().top + window.scrollY + 'px';
    }
});
</script>

<template>
   <div v-if="videoInfo" class="page stream-page">
        <div class="inner-container">
            <div class="stream-page__content">
                <section class="stream-page__header">
                    <div class="stream-page__stream">
                        <img class="stream-page__video" :src="videoInfo.poster" alt="" />
                        <span class="stream-page__remark">RECORDING</span>
                        <span class="stream-page__notice">Video playback is not included in this demo, only the page around it.</span>
                    </div>
                </section>
                <section class="stream-page__main">
                    <div class="stream-page__main-content">
                        <div class="stream-page__main-header">
                            <div class="stream-page__main-base-info">
                                <Rating />
                                <span class="stream-page__main-platform" >{{ videoInfo.topic }}</span>
                            </div>
                            <h1 class="stream-page__main-name">
                                {{ videoInfo.title }}
                            </h1>
                            <div class="stream-page__main-live-info">
                                <span ref="started" class="stream-page__main-live-info-text">{{ videoInfo.viewCount.toLocaleString('en-US') }} views</span>
                                <span class="stream-page__main-live-info-text">Published {{ publishAt }}</span>
                            </div>
                            <div class="stream-page__main-reaction">
                                <button type="button" class="stream-page__main-reaction-button" :aria-pressed="demoStore.isLiked(likeKey)" aria-label="Like" @click="react(likeKey, dislikeKey)">
                                    <img class="stream-page__main-reaction-icon" src="@/assets/svg/like.svg" alt=""/>
                                    <span class="stream-page__main-reaction-text">{{ 233 + (demoStore.isLiked(likeKey) ? 1 : 0) }}</span>
                                </button>
                                <button type="button" class="stream-page__main-reaction-button" :aria-pressed="demoStore.isLiked(dislikeKey)" aria-label="Dislike" @click="react(dislikeKey, likeKey)">
                                    <img class="stream-page__main-reaction-icon" src="@/assets/svg/dislike.svg" alt=""/>
                                    <span class="stream-page__main-reaction-text">{{ 23 + (demoStore.isLiked(dislikeKey) ? 1 : 0) }}</span>
                                </button>
                                <button type="button" class="stream-page__main-reaction-button stream-page__main-reaction-button--comment mobile" aria-label="Open the chat" @click="openChatMobile()">
                                    <img class="stream-page__main-reaction-icon" src="@/assets/svg/commentNew.svg" alt=""/>
                                </button>
                            </div>
                            <div class="stream-page__main-line"></div>
                        </div>
                        <div class="stream-page__channel">
                            <div class="stream-page__channel-logo">
                                <img class="stream-page__channel-img" alt="" :src="videoInfo.channelImage"/>
                            </div>
                            <div class="stream-page__channel-info">
                                <h2 class="stream-page__channel-name">{{ videoInfo.channelTitle }}</h2>
                                <span class="stream-page__channel-subscribers">12.4k subscribers</span>
                            </div>
                            <div class="stream-page__channel-buttons">
                                <button type="button" class="stream-page__donate desktop" @click="toDonate">Donate</button>
                                <button type="button" class="stream-page__follow btn-purple" :aria-pressed="demoStore.isLiked(followKey)" @click="demoStore.toggleLike(followKey)">{{ demoStore.isLiked(followKey) ? 'Following' : 'Follow' }}</button>
                            </div>
                        </div>
                        <p class="stream-page__desc">{{ videoInfo.description }}</p>
                        <button type="button" class="stream-page__donate mobile" @click="toDonate">Donate</button>
                    </div>
                    <Transition>
                        <div v-if="isChatMobileOpen" class="stream-page__chat mobile">
                            <Chat :messages="messages" @close="closeChatMobile()"/>
                            <form class="stream-page__chat-bottom" @submit.prevent="send">
                                <div class="stream-page__chat-bottom-container">
                                    <img src="@/assets/svg/smileCycle.svg" alt=""/>
                                    <input v-model="text" class="stream-page__chat-input" placeholder="Write something" aria-label="Message" maxlength="500" enterkeyhint="send" />
                                </div>
                            </form>
                        </div>
                    </Transition>
                </section>
            </div>
            <div ref="chatDesktop" class="stream-page__chat-desktop desktop">
                <div ref="chat" class="stream-page__chat-desktop-messages" aria-live="polite">
                    <div class="stream-page__chat-desktop-message" v-for="item in messages" :key="item.id">
                        <span class="stream-page__chat-desktop-button">
                            <img class="stream-page__chat-desktop-img" :src="item.img" :alt="item.name" />
                        </span>
                        <div class="stream-page__chat-desktop-text"><strong>{{ item.name }}</strong> {{ item.comment }}</div>
                    </div>
                </div>
                <form class="stream-page__chat-desktop-bottom" @submit.prevent="send">
                    <div class="stream-page__emogies">
                        <EmojisPicker @picked="emojiPicked"></EmojisPicker>
                    </div>
                    <input class="stream-page__chat-desktop-input" placeholder="Message" aria-label="Message" maxlength="500" v-model="text" />
                </form>
            </div>
        </div>
   </div>
   <div v-else class="page stream-page">
        <div class="inner-container">
            <h1 class="stream-page__main-name">This recording does not exist</h1>
            <router-link to="/streamList" class="btn-purple">All recordings</router-link>
        </div>
   </div>
</template>

<style lang="scss" scoped> 
.stream-page {
    background-color: #000000;
    min-height: 100vh;
    background-image: url('@/assets/img/blognews/bg.png');
    background-size: cover;
    background-repeat: no-repeat;
    .inner-container {
        @include width-restriction;
        padding: 12.84rem 0 6.34rem ;
        display: flex;
        flex-flow: row;
        gap: 2.57rem;
        width: 100% !important;
        position: relative;

        @media only screen and (min-width: 850px) {
            padding: 6.85rem 6.42rem 12.5rem;
        }
    }
    &__header {
        position: relative;
    }
    &__video {
        position: relative;
        display: block;
        width: 100%;
        object-fit: cover;
        border: none;
        aspect-ratio: 375/ 175;
        @media (min-width: 850px) {
            aspect-ratio: 1320/743;
        }
    }
    &__notice {
        position: absolute;
        left: 2.11rem;
        bottom: 2.11rem;
        right: 2.11rem;
        padding: 1rem 1.4rem;
        border-radius: 8px;
        font-size: 1.4rem;
        background: rgba(0, 0, 0, .65);
    }
    &__remark {
        position: absolute;
        top: 2.11rem;
        right: 2.11rem;
        background: var(--color-red);
        border-radius: 6px;
        padding: 4.9px 4.9px 3.3px 5.7px;

        font-family: 'DELIRIUM';
        font-style: normal;
        font-weight: 400;
        font-size: 20px;
        line-height: 85%;

        @media (min-width: 850px) {
            top: 3.55rem;
            right: 3.55rem;
        }
    }
    &__main {
        position: relative;
        margin-top: 4.22rem;
    }
    &__main-content {
        padding: 0 3.38rem;

        @media (min-width: 850px) {
            padding: 0;
        }

    }
    &__main-header {
        display: flex;
        flex-flow: column;
    }
    &__main-base-info {
        display: flex;
        flex-flow: row;
        gap: 2.11rem;
        align-items: center;
    }
    &__main-platform {
        font-weight: 400;
        font-size: 2.53rem;
        line-height: 85%;

        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__main-name {
        font-family: 'DELIRIUM';
        font-weight: 400;
        font-size: 4.51rem;
        line-height: 85%;

        margin-top: 2.81rem;

        @media (min-width: 850px) {
            font-size: 4.28rem;
        }
    }
    &__main-live-info {
        display: flex;
        flex-flow: row;
        gap: 2.11rem;

        margin-top: 0.98rem;
    }
    &__main-live-info-text {
        font-weight: 400;
        font-size: 2rem;
        line-height: 85%;

        opacity: 0.5;

        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__main-reaction {
        display: flex;
        flex-flow: row;
        gap: 1.7rem;

        margin-top: 3.8rem;
    }
    &__main-reaction-button {
        display: flex;
        flex-flow: row;
        gap: 1.26rem;
        align-items: center;
        justify-content: center;

        background-color: rgba(255, 255, 255, 0.09);
        border: 0.79602px solid rgba(255, 255, 255, 0.17);
        backdrop-filter: blur(6.36816px);

        border-radius: 5.57214px;

        width: 10.4rem;
        height: 3.8rem;

        @media (min-width: 850px) {
            width: 7.96rem;
            height: 2.91rem;
        }
    }
    &__main-reaction-button:hover {
        background-color: rgba(255, 255, 255, 0.18)
    }
    &__main-reaction-button--comment {
        width: 8.73rem;
    }
    &__main-reaction-icon {
        width: 2.46rem;
        height: 2.28rem;

        @media (min-width: 850px) {
            width: 1.88rem;
            height: 1.74rem;
        }
    }
    &__main-reaction-text {
        font-weight: 400;
        font-size: 2rem;
        line-height: 85%;

        opacity: 0.5;

        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__main-line {
        border-top: 1px solid rgba(242, 242, 242, 0.25);
        width: 100%;
        margin-top: 2.95rem;
    }
    &__channel {
        margin-top: 2.95rem;
        display: flex;
        flex-flow: row;
        align-items: center;
    }
    &__channel-logo {
        position: relative;
        cursor: pointer;
    }
    &__channel-img {
        border: 1px solid var(--color-purple-dark);
        border-radius: 100%;
        width: 7.88rem;
        height: 7.88rem;

    }
    &__channel-remark {
        position: absolute;
        bottom: 0;
        left: 8px;
        top: auto;
        right: 0;

        width: fit-content;
        height: fit-content;

        padding: 0.56rem;

        font-family: 'DELIRIUM';
        font-style: normal;
        font-weight: 400;
        font-size: 2rem;
        line-height: 85%;
    }
    &__channel-info {
        display: flex;
        flex-flow: column;
        gap: 0.28rem;
        margin-left: 1.41rem;
    }
    &__channel-name {
        font-family: 'DELIRIUM';
        font-style: normal;
        font-weight: 400;
        font-size: 4.51rem;
        line-height: 85%;

        color: var(--color-purple-dark);

        @media (min-width: 850px) {
            font-size: 3.42rem;
        }
    }
    &__channel-subscribers {
        font-weight: 400;
        font-size: 2rem;
        line-height: 85%;

        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__channel-buttons {
        display: flex;
        flex-flow: row;
        margin-left: auto;

        @media (min-width: 850px) {
            gap: 3.25rem;
        }
    }
    &__follow {
        font-weight: 500;
        font-size: 2.25rem;
        line-height: 85%;

        padding: 1.13rem 4.65rem;

        @media (min-width: 850px) {
            width: 17.8rem;
            height: 3.85rem;
            font-size: 2rem;
            padding: auto;
        }
    }
    &__desc {
        margin-top: 2.81rem;

        font-weight: 400;
        font-size: 2.25rem;
        line-height: 140%;

        opacity: 0.7;

        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__donate {
        display: inline-block;
        margin-top: 5.28rem;
        width: 100%;
        padding: 1.47rem;
        font-weight: 600;
        font-size: 2.25rem;
        line-height: 85%;
        text-align: center;

        color: var(--color-purple-dark);
        border: 2px solid var(--color-purple-dark);
        border-radius: 5px;

        transition: all 0.3s;

        @media (min-width: 850px) {
            width: 17.8rem;
            height: 3.85rem;
            padding: inherit;

            font-size: 2rem;

            margin-top: 0;
        }
    }
    &__donate:hover {
        background: var(--color-purple-dark);
        color: white;
    }
    &__chat {
        width: 100%;
        position: absolute;
        z-index: 10;
        top: 0;
    }
    &__chat-bottom {
        position: fixed;
        bottom: 0;
        background: linear-gradient(90.33deg, rgba(0, 0, 0, 0.062) 0.24%, rgba(240, 237, 247, 0.043) 94.13%);
        backdrop-filter: blur(45px);
        border: 1px solid  rgba(255, 255, 255, 0.38);

        width: 100%;
    }
    &__chat-input {
        display: block;
        margin-left: 1.83rem;
        width: 100%;
    }
    &__chat-input::placeholder {
        font-weight: 600;
        font-size: 2.25rem;
        line-height: 112%;

        letter-spacing: 0.025em;

        color: white;
    }
    &__chat-bottom-container {
        width: 100%;
        height: 100%;
        background: linear-gradient(90.33deg, rgba(0, 0, 0, 0.062) 0.24%, rgba(240, 237, 247, 0.043) 94.13%);
        backdrop-filter: blur(45px);
        padding: 1.7rem 1.7rem 1.7rem  2.11rem ;

        display: flex;
        flex-flow: row;
        align-items: center;

    }
    &__chat-desktop {
        position: relative;
        z-index: 10000;
        display: flex;
        flex-flow: column;
    }
    &__chat-desktop-messages::-webkit-scrollbar { 
        display: none;  /* Safari and Chrome */
    }
    &__chat-desktop-messages {
        display: flex;
        flex-flow: column;
        gap: 1.71rem;

        overflow-y: scroll;
        overflow-x: visible;
        -ms-overflow-style: none;  /* Internet Explorer 10+ */
        scrollbar-width: none;
    }
    &__chat-desktop-message {
        display: flex;
        flex-flow: row;
        align-items: end;
        gap: 1.28rem;


    }
    &__chat-desktop-img {
        cursor: pointer;
        width: 3rem;
        height: 3rem;
        border-radius: 100%;
    }
    &__chat-desktop-text {
        border-radius: 8px 8px 8px 0px;

        padding: 1.58rem 2.74rem;
        min-width: 26rem;
        height: fit-content;
        background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);

        border: 1px solid rgba(255, 255, 255, 0.2);

    }
    &__chat-desktop-bottom {
        margin-top: 3.85rem;
        width: 100%;
        background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
        border-radius: 7px;

        border: 1px solid rgba(255, 255, 255, 0.2);

        padding: 1rem 2.31rem;

        display: flex;
        flex-flow: row;
        align-items: center;
    }
    &__chat-desktop-input {
        margin-left: 1.45rem;
    }
    &__emogies {
        width: fit-content;
        height: fit-content;

        opacity: 0.5;
    }
}
</style>