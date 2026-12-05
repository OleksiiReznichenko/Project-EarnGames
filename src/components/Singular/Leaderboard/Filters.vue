<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

// FILTERS DATA, EVERY FILTER IS A PAGE
const data = [
    { name: 'Profile', to: 'leaderboardProfile' },
    { name: 'Statistics', to: 'leaderboardStatistics' },
    { name: 'Guild', to: 'leaderboardGuild' },
    { name: 'NFT', to: 'leaderboardNFT' },
    { name: 'Achievements', to: 'leaderboardAchievements' },
];
</script>

<template>
    <nav class="filters" aria-label="Leaderboard sections">
        <router-link class="filters__el btn" v-for="item in data" :key="item.to" :to="{ name: item.to }"
            :class="{ picked: route.name === item.to }" :aria-current="route.name === item.to ? 'page' : undefined">
            {{ item.name }}</router-link>
    </nav>
</template>

<style lang="scss" scoped>
.filters {
    display: flex;

    @media only screen and (min-width: 670px) and (max-width: 850px) {
        justify-content: center;
    }

    @media only screen and (max-width: 850px) {
        overflow-x: scroll;
        white-space: nowrap;
        align-items: center;
        padding: 2rem 0;
    }

    &__el {
        margin-right: 1.71rem;
        background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
        backdrop-filter: blur(4.5px);
        border-radius: 87px;
        padding: 0.85rem 2.14rem;
        border: 1px solid;
        border-color: rgba(255, 255, 255, 0.37);

        @media only screen and (max-width: 850px) {
            font-size: 15px !important;
            &:first-child {
                margin-left: 2rem;
            }
        }

        @media only screen and (min-width: 500px) and (max-width: 850px) {
            &:first-child {
                margin-left: 0;
            }
        }
    }

    .picked {
        background: rgba(144, 55, 214, 0.5);
        border-color: rgba(255, 255, 255, 0.06);
    }
}
</style>
