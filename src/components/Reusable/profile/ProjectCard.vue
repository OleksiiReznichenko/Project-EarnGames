<script setup lang="ts">
import type { PropType } from 'vue';
import type { Project } from '@/data/projects';
import { formatMoney } from '@/services/demo/money';

const props = defineProps({
    project: {
        type: Object as PropType<Project>,
        required: true
    },
    // CENTS
    funds: {
        type: Number,
        required: true
    }
});
</script>

<template>
    <div class="project-card">
        <img class="project-card__img" src="@/assets/img/profile/bulb.png" alt=""/>
        <div class="project-card__content">
            <span class="project-card__button mobile">End time {{ props.project.endTime }}</span>
            <div class="project-card__base">
                <h2 class="project-card__name">{{ props.project.name }}</h2>
                <p class="project-card__desc">{{ props.project.description }}</p>
            </div>
            <div class="project-card__line"></div>
            <div class="project-card__info">
                <div class="project-card__item">
                    <h3 class="project-card__key">My Funds</h3>
                    <span class="project-card__value">$ {{ formatMoney(props.funds) }}</span>
                </div>
                <div class="project-card__item">
                    <h3 class="project-card__key">Rate</h3>
                    <span class="project-card__value">{{ (props.project.apy / 100).toFixed(2) }}%</span>
                </div>
            </div>
            <div class="project-card__buttons">
                <span class="project-card__button desktop">End time {{ props.project.endTime }}</span>
                <router-link :to="{ name: 'ProjectPage', params: { id: props.project.id } }" class="project-card__commit">Invest more</router-link>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.project-card {
    cursor: pointer;
    padding: 0 3.52rem 3.52rem 3.1rem;

    background: linear-gradient(90.71deg, rgba(255, 255, 255, 0.065) 0.51%, rgba(240, 237, 247, 0.08) 116.99%);
    backdrop-filter: blur(40px);
    /* Note: backdrop-filter has minimal browser support */

    border-radius: 15px;
    border: 1px solid rgba(255, 255, 255, 0.2);

    @media (min-width: 850px) {
        display: flex;
        flex-flow: row;

        padding: 0 3.6rem 2.31rem 2.31rem;
    }
    &__img {
        margin-left: 1.83rem;
        mix-blend-mode: normal;
        @media (min-width: 850px) {
            width: 16rem;
            height: 10rem;
        }
    }
    &__content {
        @media (min-width: 850px) {
            display: flex;
            flex-flow: row;
            align-items: center;
        }
    }
    &__button {
        margin-top: 3.24rem;
        padding: 1.12rem 2.53rem;

        font-weight: 400;
        font-size: 2.25rem;
        line-height: 140%;

        background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.047) 0.24%, rgba(240, 237, 247, 0.0245) 94.13%);
        backdrop-filter: blur(8px);
        /* Note: backdrop-filter has minimal browser support */

        border-radius: 8px;

        border: 1px solid rgba(255, 255, 255, 0.2);

        &:hover {
            filter: brightness(75%);
        }
        @media (min-width: 850px) {
            height: fit-content;
            white-space: nowrap;
            padding: 0.7rem 1.54rem;
            font-size: 1.37rem;
        }
    }
    &__base {
        @media (min-width: 850px) {
            margin-left: 4.96rem;
            display: flex;
            flex-flow: column;
            gap: 0.86rem;

            width: 37%;
        }
    }
    &__name {
        margin-top: 2.11rem;
        font-weight: 600;
        font-size: 4.51rem;
        line-height: 5.49rem;

        @media (min-width: 850px) {
            font-size: 2rem;
            line-height: 2.5rem;
        }
    }
    &__desc {
        margin-top: 1.7rem;
        font-weight: 400;
        font-size: 2.53rem;
        line-height: 120%;
        @media (min-width: 850px) {
            font-size: 1.54rem;
            margin-top: 0.86rem;
        } 
    }
    &__line {
        margin-top: 2.81rem;
        border-top: 1px solid rgba(255, 255, 255, 0.2);
    }
    &__info {
        display: flex;
        flex-flow: row;
        gap: 4.93rem;

        margin-top: 2.81rem;

        @media (min-width: 850px) {
            gap: 5rem;
            margin-left: 4.45rem;
            margin-top: 0;
        }
    }
    &__item {
        display: flex;
        flex-flow: column;

        @media (min-width: 850px) {
            gap: 0.43rem;
        }
    }
    &__key {
        font-weight: 600;
        font-size: 2.25rem;
        line-height: 140%;
        color: var(--color-purple-dark);

        @media (min-width: 850px) {
            font-size: 1.37rem;
            white-space: nowrap;
        }
    }
    &__value {
        font-weight: 500;
        font-size: 3.38rem;
        line-height: 140%;

        @media (min-width: 850px) {
            font-size: 2rem;
            white-space: nowrap;
        }
    }
    &__commit {
        margin-top: 3.66rem;
        padding: 1.12rem 6.48rem;

        font-weight: 600;
        font-size: 2.25rem;
        line-height: 140%;

        background-color: var(--color-purple-dark);

        backdrop-filter: blur(8px);
        /* Note: backdrop-filter has minimal browser support */


        border-radius: 8px;

        &:hover {
            filter: brightness(75%);
        }

        @media (min-width: 850px) {
            height: fit-content;
            white-space: nowrap;
            padding: 0.7rem 1.54rem;
            font-size: 1.37rem;

            margin-top: 0;
            width: 100%;
        }
    }
    &__buttons {
        
        @media (min-width: 850px) {
            
            display: flex;
            flex-flow: column;
            gap: 0.7rem;
            margin-left: auto;
            align-items: baseline;
        }
        @media (min-width: 1200px) {
            flex-flow: row;
            gap: 2rem;
        }
    }
}
</style>