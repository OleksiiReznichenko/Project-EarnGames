<script setup lang="ts">
import TournamentCard from '@/components/Reusable/profile/TournamentCard.vue';
import TournamentTable from '@/components/Singular/profile/TournamentTable.vue';
import { storeToRefs } from 'pinia';
import { useTournamentsStore } from '@/stores/tournaments';

const { registered } = storeToRefs(useTournamentsStore());
</script>

<template>
    <div class="page page-tournaments">
        <div class="page-tournaments__mobile mobile">
            <span class="page-tournaments__title">My tournaments</span>
            <div class="page-tournaments__line"></div>
            <div class="page-tournaments__cards">
                <TournamentCard v-for="item in registered" :key="item.id" :tournament="item" />
                <p v-if="!registered.length">No tournaments yet. <router-link to="/tournaments">Find a tournament</router-link></p>
            </div>
        </div>
        <div class="page-tournaments__desktop desktop">
            <TournamentTable />
        </div>
    </div>
</template>

<style lang="scss" scoped>
.page-tournaments {
    padding: 0 0 7.32rem;
    @media (min-width: 850px) {
        padding: 0 0 18rem;
    }
    &__title {
        font-weight: 400;
        font-size: 2.53rem;
        line-height: 2.95rem;
    }
    &__line {
        margin-top: 1.41rem;
        width: 100%;
        border-top: 1px solid rgba(242, 242, 242, 0.2);
    }
    &__cards {
        margin-top: 2.81rem;

        display: grid;
        grid-template-columns: repeat(1, 1fr);
        grid-gap: 2.11rem;

        @media (min-width: 700px) {
            grid-template-columns: repeat(2, 1fr);
        }
    }
}
</style>