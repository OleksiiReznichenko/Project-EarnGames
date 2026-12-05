<script setup lang="ts">
import type { PropType } from 'vue';
import { formatNumber, type Project } from '@/data/projects';

const props = defineProps({
    project: {
        type: Object as PropType<Project>,
        required: true
    }
});
</script>

<template>
    <router-link :to="{ name: 'ProjectPage', params: { id: props.project.id } }" class="card">
        <img src="@/assets/img/Launchpad/card-img.png" alt="" class="card__img">
        <div class="card__wrapper">
            <div class="card__header">
                <span class="card__header__title">{{ props.project.name }}</span>
                <span class="card__header__button btn-purple desktop">Invest now</span>
            </div>
            <div class="card__descr">{{ props.project.shortDescription }}</div>
            <div class="card__info-box">
                <div class="card__info-box__el">
                    <span class="card__info-box__el__text">Rate:</span>
                    <span class="card__info-box__number">{{ (props.project.apy / 100).toFixed(2) }} %</span>
                </div>
                <div class="card__info-box__el">
                    <span class="card__info-box__el__text">Participants:</span>
                    <span class="card__info-box__number">{{ formatNumber(props.project.participants) }}</span>
                </div>
                <div class="card__info-box__el">
                    <span class="card__info-box__el__text">Total staked:</span>
                    <span class="card__info-box__number">{{ formatNumber(props.project.totalStaked) }}</span>
                </div>
            </div>
            <span class="card__header__button btn-purple mobile">Invest now</span>
        </div>
    </router-link>
</template>

<style lang="scss">
.card {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 15px;
    width: calc(570px * 100vw / 1920px);
    max-width: 570px;
    display: flex;
    flex-direction: column;
    justify-self: center;
    overflow: hidden;

    @media only screen and (max-width: 1024px) {
        width: 100%;
    }

    &__img {
        mix-blend-mode: lighten;
    }

    &__wrapper {
        padding: 2.6rem 2.2rem;
    }

    &__header {
        display: flex;
        justify-content: space-between;

        &__title {
            font-weight: 600;
            font-size: 3.1rem;
            line-height: 3.8rem;

            @media only screen and (max-width: 1400px) and (min-width: 1024px) {
                font-size: 2.5rem;
            }
        }

        &__button {
            font-weight: 600;
            font-size: 2.06rem;
            line-height: 85%;
            padding: 1.1rem 4rem;
            white-space: nowrap;
            align-self: center;

            @media only screen and (max-width: 850px) {
                margin-top: 2.8rem;
                background: #B960FF;
                border-radius: 10px;
                width: 100%;
            }
        }
    }

    &__descr {
        margin-top: 1.3rem;
        font-size: 18px;
        line-height: 140%;
    }

    &__info-box {
        margin-top: 4.3rem;
        display: flex;
        flex-direction: column;
        gap: 2.6rem;

        &__el {
            display: flex;
            justify-content: space-between;

            &__text {
                font-weight: 600;
                font-size: 2.06rem;
                line-height: 2.5rem;
            }

            &__number {
                font-weight: 500;
                font-size: 2.06rem;
                line-height: 140%;
            }
        }
    }
}
</style>