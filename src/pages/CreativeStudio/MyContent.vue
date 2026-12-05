<script setup lang="ts">
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import Video from '@/components/Reusable/CreativeStudio/Video.vue';
import Forum, { type ForumTopic } from '@/components/Reusable/CreativeStudio/Forum.vue';
import { useCreativeStudioStore } from '@/stores/creativeStudio';

const { videos } = storeToRefs(useCreativeStudioStore());

const isAllVideos = ref(false);
const isAllTopics = ref(false);
const shownVideos = computed(() => isAllVideos.value ? videos.value : videos.value.slice(0, 2));

// FICTIONAL FORUM TOPICS
const topics: ForumTopic[] = [
    { views: '12k', title: 'We evaluate your streams', author: 'DEwOoodo', date: '1 minute ago', votes: 240, replies: 120, reads: '12.8k', last: 'DEwOoodo', lastDate: '25 June, 2022, 05:09 PM' },
    { views: '8k', title: 'Best night routes in Neon Rider', author: 'Gohar', date: '2 hours ago', votes: 184, replies: 76, reads: '8.1k', last: 'Surfside', lastDate: '24 June, 2022, 11:42 AM' },
    { views: '5k', title: 'Ideas for the next guide', author: 'Mwoodo', date: 'Yesterday', votes: 96, replies: 41, reads: '5.3k', last: 'Lumen', lastDate: '22 June, 2022, 08:15 PM' },
];
const shownTopics = computed(() => isAllTopics.value ? topics : topics.slice(0, 2));
</script>

<template>
   <div class="page page-my-content">
        <h2 class="title">Videos</h2>
        <div class="block">
            <template v-for="(item, index) in shownVideos" :key="item.id">
                <div v-if="index" class="line"></div>
                <Video :video="item" :is-editable="true"/>
            </template>
            <p v-if="!videos.length">No content yet. <router-link to="/upload">Add a video</router-link></p>
            <button v-if="videos.length > 2" type="button" class="showAll" @click="isAllVideos = !isAllVideos">{{ isAllVideos ? 'Show less' : 'Show all' }}</button>
        </div>
        <h2 class="title title-next">Forum</h2>
        <div class="block">
            <template v-for="(item, index) in shownTopics" :key="item.title">
                <div v-if="index" class="line"></div>
                <Forum :topic="item"/>
            </template>
            <button type="button" class="showAll" @click="isAllTopics = !isAllTopics">{{ isAllTopics ? 'Show less' : 'Show all' }}</button>
        </div>
   </div>
</template>

<style lang="scss" scoped>
.page-my-content {
    width: 100%;
    display: flex;
    flex-flow: column;
    align-items: baseline;
    .title {
        font-weight: 600;
        font-size: 2.74rem;
        line-height: 3.34rem;
    }
    .block {
        width: 100%;
        margin-top: 2.5rem;
        display: flex;
        flex-flow: column;
        gap: 1.28rem;

        @media (max-width: 850px) {
            gap: 2.11rem;
        }
    }
    .showAll {
        font-weight: 400;
        font-size: 1.71rem;
        line-height: 2rem;
        color: var(--color-purple-dark);

        width: fit-content;
        margin-left: auto;

        &:hover {
            color: var(--color-purple-light)
        }

        @media (max-width: 850px) {
            font-size: 2.53rem;
            line-height: 2.96rem;
            margin-top: 1.41rem;
        }
    }
    .title-next {
        margin-top: 4.97rem;

        @media (max-width: 850px) {
            margin-top: 5.63rem;
        }
    }
}
</style>