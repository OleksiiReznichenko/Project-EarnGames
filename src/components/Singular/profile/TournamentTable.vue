<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useTournamentsStore } from '@/stores/tournaments';

const { registered } = storeToRefs(useTournamentsStore());
</script>

<template>
    <div class="tournament-table">
        <table class="tournament-table__table">
            <tr class="tournament-table__row tournament-table__row--first">
                <th class="tournament-table__item tournament-table__name tournament-table__name--first" scope="col">Tournament name</th>
                <th class="tournament-table__item tournament-table__name" scope="col">Date</th>
                <th class="tournament-table__item tournament-table__name" scope="col">Status</th>
                <th class="tournament-table__item tournament-table__name" scope="col">Place</th>
                <th class="tournament-table__item tournament-table__name" scope="col">Prize</th>
                <th class="tournament-table__item tournament-table__name" scope="col">Matches</th>
                <th class="tournament-table__item tournament-table__name" scope="col">Time</th>
            </tr>
            <tr class="tournament-table__row" v-for="item in registered" :key="item.id">
                <td class="tournament-table__item tournament-table__item--first">
                    <img class="tournament-table__img" src="@/assets/img/profile/tournamentSmall.png" alt=""/>
                    <router-link :to="{ name: 'tournamentGame', params: { id: item.id } }">{{ item.name }}</router-link>
                </td>
                <td class="tournament-table__item">{{ item.date }}</td>
                <td class="tournament-table__item">{{ item.isFinished ? 'Finished' : 'Registered' }}</td>
                <td class="tournament-table__item">{{ item.isFinished ? 3 : '-' }}</td>
                <td class="tournament-table__item">{{ item.isFinished ? `$ ${item.prizes[2]}` : '-' }}</td>
                <td class="tournament-table__item">{{ item.matches }}</td>
                <td class="tournament-table__item">{{ item.time }}</td>
            </tr>
            <tr v-if="!registered.length" class="tournament-table__row">
                <td class="tournament-table__item" colspan="7">No tournaments yet. <router-link to="/tournaments">Find a tournament</router-link></td>
            </tr>
        </table>
    </div>
</template>

<style lang="scss" scoped>
.tournament-table {

    &__table {
        width: 100%;

        border-collapse: collapse;
        text-align: center;
    }
    &__name {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 2rem;
    }
    &__name--first {
        text-align: left;
    }
    &__row--first {
        text-align: center;
        border-bottom: 1px solid rgba(242, 242, 242, 0.2);
    }
    &__item {
        padding: 1.45rem 0;

        font-weight: 500;
        font-size: 1.54rem;
        line-height: 85%;

    }
    &__item--first {
        display: flex;
        flex-flow: row;
        gap: 1.28rem;
        align-items: center;
    }
    &__img {
        width: 4.28rem;
        height: 4.28rem;
    }
}
</style>