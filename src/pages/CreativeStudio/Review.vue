<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import Chart from '@/components/Reusable/CreativeStudio/Chart.vue';
import Video from '@/components/Reusable/CreativeStudio/Video.vue';
import { getReviewOptions, getStudioLabels } from '@/data/studio';
import { useCreativeStudioStore } from '@/stores/creativeStudio';

const { period, popularVideos } = storeToRefs(useCreativeStudioStore());

const data = computed(() => getReviewOptions(period.value));
const labels = computed(() => getStudioLabels(period.value));
</script>

<template>
    <div class="page page-review">
        <Chart :is-options="true" :options="data" :labels="labels"/>
        <h2 class="most-popular">Most popular content<br class="mobile"> for the period</h2>
        <div class="video-list">
            <template v-for="(item, index) in popularVideos.slice(0, 3)" :key="item.id">
                <div v-if="index" class="line"></div>
                <Video :video="item"/>
            </template>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.page-review {
    .most-popular {
        margin-top: 4.28rem;
        font-weight: 600;
        font-size: 2.74rem;
        line-height: 140%;

        @media (max-width: 850px) {
            margin-top: 8rem;
            font-size: 3.38rem;
        }
    }
    .video-list {
        margin-top: 2.57rem;
        display: flex;
        flex-flow: column;
        gap: 1.28rem;

        @media (max-width: 850px) {
            margin-top: 2.81rem;
            gap: 2.81rem;
        }
    }
}
</style>