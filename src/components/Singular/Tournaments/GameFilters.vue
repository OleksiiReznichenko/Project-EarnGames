<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { tournamentGames } from '@/data/tournaments';
import { useTournamentsStore } from '@/stores/tournaments';

const tournamentsStore = useTournamentsStore();
const { activeGameId } = storeToRefs(tournamentsStore);

// FILTERS DATA
const data = [{ id: null, name: 'All games' }, ...tournamentGames.map(item => ({ id: item.id, name: item.title }))];
</script>

<template>
    <div class="filters">
        <button type="button" class="filters__el btn" v-for="item in data" :key="item.name" :class="{ picked: activeGameId === item.id }"
            :aria-pressed="activeGameId === item.id" @click="tournamentsStore.setActiveGame(item.id)">
            {{ item.name }}</button>
    </div>
</template>

<style lang="scss" scoped>
.filters {
    display: flex;

    @media only screen and (max-width: 850px) {
        overflow-x: scroll;
        white-space: nowrap;
        align-items: center;
        padding: 2rem 0;
    }

    &__el {
        font-size: 1.37rem;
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
    }

    .picked {
        background: rgba(144, 55, 214, 0.5);
        border-color: rgba(255, 255, 255, 0.06);
    }
}
</style>
