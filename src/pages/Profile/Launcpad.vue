<script setup lang="ts">
import { storeToRefs } from 'pinia';
import ProjectCard from '@/components/Reusable/profile/ProjectCard.vue';
import { useLaunchpadStore } from '@/stores/launchpad';

const { applications } = storeToRefs(useLaunchpadStore());
</script>

<template>
    <div class="page page-launcpad">
        <ProjectCard v-for="item in applications" :key="item.project.id" :project="item.project" :funds="item.data.amount" />
        <p v-if="!applications.length" class="demo-note">You have not joined any project yet. <router-link to="/Launchpad">Open Launchpad</router-link></p>
    </div>
</template>

<style lang="scss" scoped>
.page-launcpad {
    display: flex;
    flex-flow: column;
    gap: 2.81rem;
    padding: 0 3.38rem;
}
</style>