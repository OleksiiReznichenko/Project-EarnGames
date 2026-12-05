<script setup lang="ts">
import NavigationButton from '@/components/Reusable/NavigationButton.vue';
import { useCreativeStudioStore } from '@/stores/creativeStudio';
import { storeToRefs } from 'pinia';

const creativeStudioStore = useCreativeStudioStore();
const { analyticsNav } = storeToRefs(creativeStudioStore);
</script>

<template>
    <nav class="analytics-navigation" aria-label="Analytics">
        <RouterLink v-for="item in analyticsNav" :key="item.to" :to="{ name: item.to }">
            <NavigationButton :active="item.active" :name="item.name" />
        </RouterLink>
    </nav>
</template>

<style lang="scss" scoped>
.analytics-navigation {
    display: flex;
    flex-flow: row;
    gap: 4.71rem;

    @media (max-width: 850px) {
        width: 100%;
        justify-content: space-between;
    }
}
</style>