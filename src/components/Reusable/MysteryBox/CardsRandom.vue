<script setup lang="ts">
import { computed } from 'vue';
import { ROLL_PATTERN, tickets, type TicketColor } from '@/data/mysteryBox';

const props = defineProps<{
    reward: TicketColor,
}>();

// DECORATIVE CARDS AROUND THE PREDEFINED REWARD
const cards = computed(() => [...ROLL_PATTERN, props.reward, 'Purple', 'Blue', 'Orange'].map(color => tickets[color as TicketColor]));
</script>

<template>
    <div class="card-box" aria-hidden="true">
        <div class="card" v-for="(ticket, index) in cards" :key="index" :class="'card' + (index + 1).toString()">
            <div class="card-box__el" :class="ticket.className">
                <div class="card-box__el__content">
                    <div class="card-box__el__content__wrapper">
                        <div class="card-box__el__content__type">{{ ticket.tier }}</div>
                        <p class="card-box__el__content__title">{{ ticket.title }}</p>
                        <div class="card-box__el__content__info">
                            <div class="card-box__el__content__info__el">
                                <span class="card-box__el__content__info__el__title">Rarity</span>
                                <span class="card-box__el__content__info__el__number">{{ ticket.rarity }}</span>
                            </div>
                            <div class="card-box__el__content__info__el">
                                <span class="card-box__el__content__info__el__title">Count</span>
                                <span class="card-box__el__content__info__el__number">{{ ticket.count }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.card {
    align-self: center;
    z-index: 1000000;


    &-box {
        display: flex;
        gap: 2rem;

        &__el {
            background-repeat: no-repeat;
            background-size: cover;
            height: 51.6rem;
            aspect-ratio: 450 / 600;
            transform: skew(-5deg);
            display: flex;
            flex-direction: column;
            align-items: flex-end;

            &.blue {
                background-image: url('@/assets/img/MysteryBox/card-blue.png');
            }

            &.orange {
                background-image: url('@/assets/img/MysteryBox/card-orange.png');
            }

            &.purple {
                background-image: url('@/assets/img/MysteryBox/card-purple.png');
            }

            &__content {
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                width: 100%;
                height: 100%;

                &__wrapper {
                    transform: skew(5deg);
                    width: 100%;
                    padding: 5.15rem;
                    display: flex;
                    flex-direction: column;
                    align-self: flex-end;
                }

                &__type {
                    font-weight: 700;
                    font-size: 1.55rem;
                    line-height: 105.4%;
                    color: var(--color-white);
                    background: rgba(185, 96, 255, 0.52);
                    border-radius: 3px;
                    padding: 0.5rem 3rem;
                    align-self: flex-start;
                    border: 1px solid rgba(255, 255, 255, 0.61);
                }

                &__title {
                    margin-top: 1rem;
                    width: 17.5rem;
                    font-weight: 700;
                    font-size: 2.75rem;
                    line-height: 3rem;
                    color: var(--color-white);
                }

                &__info {
                    margin-top: 1.33rem;
                    display: flex;
                    gap: 3rem;

                    &__el {
                        display: flex;
                        flex-direction: column;
                        gap: 0.2rem;

                        &__title {
                            font-size: 1.55rem;
                            line-height: 105.4%;
                            color: var(--color-white);
                        }

                        &__number {
                            font-weight: 700;
                            font-size: 2.06rem;
                            line-height: 105.4%;
                            color: var(--color-white);
                        }
                    }
                }
            }
        }
    }
}
</style>