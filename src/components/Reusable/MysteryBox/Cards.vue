<script setup lang="ts">
import { tickets } from '@/data/mysteryBox';

// EVERY TICKET OF THE BOX ONCE
const list = [tickets.Blue, tickets.Orange, tickets.Purple];
</script>

<template>
    <div class="card-box" tabindex="0" role="region" aria-label="Tickets in the box">
        <template v-for="(ticket, index) in list" :key="index">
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
        </template>
    </div>
</template>

<style lang="scss" scoped>
.card-box {
    // THE STRIP STARTS AT THE TITLE, THE SKEW MOVES THE LOWER CORNERS BY HALF OF TAN(4.86DEG)
    --card-height: 51.6rem;
    --card-skew: calc(var(--card-height) * .043);
    display: flex;
    gap: 2rem;
    padding: 0 calc(6.35rem + var(--card-skew)) 1.5rem;
    // ON NARROWER DESKTOPS THE LAST CARD IS REACHED WITH A THIN SCROLLBAR
    overflow-x: auto;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.3) transparent;

    @media only screen and (min-width: 1921px) {
        padding-left: calc((100% - 1920px) / 2 + 6.35rem + var(--card-skew));
    }

    // PHONES KEEP THE ORIGINAL SWIPE STRIP
    @media only screen and (max-width: 850px) {
        padding: 0;
        transform: translateX(-10rem);
        overflow-x: scroll;
        scrollbar-width: none;
    }

    &__el {
        background-repeat: no-repeat;
        background-size: cover;
        flex: 0 0 auto;
        height: var(--card-height);
        aspect-ratio: 450 / 600;
        transform: skew(-4.86deg);
        display: flex;
        flex-direction: column;
        align-items: flex-end;



        &:first-child {
            @media only screen and (max-width: 850px) {
                margin-left: 15rem;
            }
        }

        &:last-child {
            @media only screen and (max-width: 850px) {
                margin-right: 15rem;

            }

            @media only screen and (max-width: 600px) {
                margin-right: 5rem;
            }

        }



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
                transform: skew(4.86deg);
                width: 100%;
                padding: 5.15rem;
                display: flex;
                flex-direction: column;
                align-self: flex-end;
                background-repeat: no-repeat;
                background-size: cover;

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
</style>