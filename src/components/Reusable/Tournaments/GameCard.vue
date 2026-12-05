<script setup lang="ts">
import type { PropType } from 'vue';
import type { Tournament } from '@/data/tournaments';
import { useTournamentsStore } from '@/stores/tournaments';

const props = defineProps({
    tournament: {
        type: Object as PropType<Tournament>,
        required: true
    }
});

const tournamentsStore = useTournamentsStore();
</script>

<template>
    <router-link :to="{ name: 'tournamentGame', params: { id: props.tournament.id } }" class="game-card">
        <img src="@/assets/img/Tournaments/game-icon.png" alt="" class="game-card__img desktop" />
        <img src="@/assets/img/Tournaments/game-icon-mobile.png" alt="" class="game-card__img mobile" />
        <div class="game-card__wrapper">
            <span class="game-card__time">{{ props.tournament.start }}</span>
            <strong class="game-card__game-name">{{ props.tournament.name }}</strong>
            <div class="game-card__info">
                <div class="game-card__info__el">
                    <span class="game-card__info__el__title">Matches</span>
                    <span class="game-card__info__el__descr">{{ props.tournament.matches }}</span>
                </div>
                <div class="game-card__info__el">
                    <span class="game-card__info__el__title">Time</span>
                    <span class="game-card__info__el__descr">{{ props.tournament.time }}</span>
                </div>
                <div class="game-card__info__el">
                    <span class="game-card__info__el__title">Participants</span>
                    <span class="game-card__info__el__descr">{{ tournamentsStore.getParticipants(props.tournament) }}</span>
                </div>
            </div>
        </div>
        <div class="game-card__footer">
            <div class="game-card__footer__info">
                <span class="game-card__footer__info__title">1st place prize</span>
                <span class="game-card__footer__info__descr">$ {{ props.tournament.prizes[0] }}</span>
            </div>
            <span class="game-card__footer__join-button btn-purple">{{ props.tournament.isFinished ? 'Results' : tournamentsStore.isRegistered(props.tournament.id) ? 'Joined' : 'Join' }}</span>
        </div>
    </router-link>
</template>

<style lang="scss" scoped>
.game-card {
    margin-top: 3.4rem;
    display: flex;
    flex-direction: column;
    font-weight: 500;
    width: calc(420px * 100vw / 1920px);
    max-width: 420px;
    justify-self: center;

    background: linear-gradient(138.03deg, rgba(255, 255, 255, 0.1) -42.18%, rgba(255, 255, 255, 0) 104.38%);
    border-radius: 15px;

    &:hover {
        transform: scale(1.03);
    }

    @media only screen and (max-width: 850px) {
        width: 100%;
        background: linear-gradient(92deg, rgba(255, 255, 255, 0.083) 1.41%, rgba(240, 237, 247, 0.069) 104.83%);
        backdrop-filter: blur(8px);
        max-width: none;
    }

    &__wrapper {
        padding: 1.71rem 2.56rem 0;
    }

    &__time {
        color: var(--color-white);
        font-size: 1.71rem;
        margin-top: 1.3rem;
        opacity: 0.8;
        text-transform: uppercase;
    }

    &__game-name {
        font-size: 2.73rem;
        font-weight: 600;
        margin-top: 1.28rem;
        display: block;
    }

    &__info {
        display: flex;
        justify-content: space-between;
        margin-top: 2.56rem;

        &__el {
            display: flex;
            flex-direction: column;

            &__title {
                color: #8A8A8A;
                font-size: 1.71rem;
            }

            &__descr {
                margin-top: 0.9rem;
                font-size: 2.05rem;
            }
        }
    }

    &__footer {
        background: rgba(217, 217, 217, 0.05);
        margin-top: 1.71rem;
        padding: 1.71rem 2.4rem;
        border-radius: 0px 0px 15px 15px;

        display: flex;
        justify-content: space-between;

        &__info {
            display: flex;
            flex-direction: column;

            &__title {
                color: #8A8A8A;
                font-size: 1.71rem;

            }

            &__descr {
                font-size: 2.05rem;
                margin-top: 0.85rem;
            }
        }

        &__join-button {
            align-self: center;
            height: 3.25rem;
            font-size: 1.71rem;
            line-height: 85%;
        }
    }
}
</style>