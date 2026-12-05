<script setup lang="ts">
import { storeToRefs } from 'pinia';
import Video from '@/components/Reusable/CreativeStudio/Video.vue';
import { useCreativeStudioStore } from '@/stores/creativeStudio';

const { popularVideos } = storeToRefs(useCreativeStudioStore());
</script>

<template>
    <div class="page page-content">
        <template v-for="(item, index) in popularVideos" :key="item.id">
            <div v-if="index" class="line"></div>
            <Video :video="item"/>
        </template>
    </div>
</template>

<style lang="scss" scoped>
.page-content {
    display: flex;
    flex-flow: column;
    gap: 1.28rem;

    @media (max-width: 850px) {
        margin-top: 4.22rem;
        gap: 2.81rem;
    }
}
</style>