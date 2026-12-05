<script setup lang="ts">
import { useDemoStore } from '@/stores/demo';

const demoStore = useDemoStore();

// FICTIONAL ACHIEVEMENTS, SOME OF THEM ARE UNLOCKED BY THE DEMO ACTIONS
const achievements = [
    { title: 'First steps', text: 'Join your first tournament and finish at least one match.', people: 1000, isDone: () => demoStore.tournamentRegistrations.length > 0 },
    { title: 'Collector', text: 'Have three or more items in your NFT collection at the same time.', people: 412, isDone: () => demoStore.ownedNFTs.length >= 3 },
    { title: 'Student', text: 'Enrol in a course of the Earn Games Academy and finish one lesson.', people: 287, isDone: () => demoStore.enrolments.some(item => item.progress > 0) },
    { title: 'Voice of the community', text: 'Vote on an open governance proposal before it closes.', people: 164, isDone: () => Object.keys(demoStore.votes).length > 1 },
];
</script>

<template>
    <div class="achivements">
        <div v-for="item in achievements" :key="item.title" class="achivements__el desktop">
            <img src="@/assets/img/Leaderboard/achivements-img.png" alt="" class="achivements__el__img">
            <div class="achivements__el__box">
                <span class="achivements__el__box__title">{{ item.title }}{{ item.isDone() ? ', unlocked' : '' }}</span>
                <p class="achivements__el__box__text">{{ item.text }}</p>
            </div>
            <div class="achivements__el__right">
                <span class="achivements__el__right__number">{{ item.people + (item.isDone() ? 1 : 0) }}</span>
                <span class="achivements__el__right__text">people have it</span>
            </div>
        </div>
        <div v-for="item in achievements" :key="item.title + '-mobile'" class="achivements__el mobile">
            <div class="achivements__el__header">
                <img src="@/assets/img/Leaderboard/achivements-img.png" alt="" class="achivements__el__img">
                <div class="achivements__el__right">
                    <span class="achivements__el__right__number">{{ item.people + (item.isDone() ? 1 : 0) }}</span>
                    <span class="achivements__el__right__text">people have it</span>
                </div>
            </div>
            <div class="achivements__el__box">
                <span class="achivements__el__box__title">{{ item.title }}{{ item.isDone() ? ', unlocked' : '' }}</span>
                <p class="achivements__el__box__text">{{ item.text }}</p>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.achivements {
    display: flex;
    flex-direction: column;
    gap: 3.44rem;

    &__el {
        background: rgba(255, 255, 255, 0.05);
        align-items: center;
        border-radius: 15px;
        width: 100%;
        position: relative;
        display: flex;
        justify-content: space-between;
        background-image: url('@/assets/svg/Leaderboard/achivements-bg.svg');
        background-repeat: no-repeat;
        background-position: 100%;

        @media only screen and (max-width: 850px) {
            flex-direction: column;
            background-image: none;
        }

        &__header {
            position: relative;
            width: 100%;
            background-image: url('@/assets/svg/Leaderboard/achivements-bg-mobile.svg');
            background-repeat: no-repeat;
            background-position: 100%;
            border-radius: 15px 15px 0 0;
        }

        &__img {
            position: absolute;
            height: 15.3rem;
            left: 1.35rem;
            bottom: 0;

            @media only screen and (max-width: 850px) {
                left: 0.5rem;
                bottom: -4rem;
            }
        }

        &__box {
            padding: 2.6rem 14rem 2.6rem 23.21rem;
            display: flex;
            flex-direction: column;
            gap: 2.15rem;

            @media only screen and (max-width: 850px) {
                padding: 2.4rem 3rem 5rem;
            }

            &__title {
                font-weight: 600;
                font-size: 2.4rem;
                line-height: 85%;

                @media only screen and (max-width: 850px) {
                    font-size: 23px !important;
                }
            }

            &__text {
                font-size: 1.55rem;
                line-height: 120%;

                @media only screen and (max-width: 850px) {
                    font-size: 15px !important;
                }
            }
        }

        &__right {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding-right: 3.43rem;
            gap: 0.9rem;

            @media only screen and (max-width: 850px) {
                align-items: flex-end;
                padding: 1.5rem 3rem;
            }

            &__number {
                font-weight: 600;
                font-size: 3.4rem;
                line-height: 85%;

                @media only screen and (max-width: 850px) {
                    font-size: 19px !important;
                }
            }

            &__text {
                font-weight: 500;
                font-size: 1.71rem;
                line-height: 85%;
                white-space: nowrap;

                @media only screen and (max-width: 850px) {
                    font-size: 15px !important;
                }
            }
        }
    }
}
</style>