<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { StudioPeriod, useCreativeStudioStore } from '@/stores/creativeStudio';

const studioStore = useCreativeStudioStore();
const { period } = storeToRefs(studioStore);
const isOpen = ref(false);

const select = (value: StudioPeriod): void => {
    studioStore.setPeriod(value);
    isOpen.value = false;
};

const handleFocusOut = (event: FocusEvent): void => {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) isOpen.value = false;
};
</script>

<template>
    <div class="analytics-select-container" @focusout="handleFocusOut">
        <button type="button" class="analytics-select" :aria-expanded="isOpen" @click="isOpen = !isOpen">
            <span class="text">{{ period }}</span>
            <img class="img" src="@/assets/svg/arrowWhite.svg" alt="" />
        </button>
        <ul v-if="isOpen" class="analytics-select__list">
            <li v-for="item in StudioPeriod" :key="item">
                <button type="button" class="analytics-select__option" :class="{ 'analytics-select__option--active': item === period }" @click="select(item)">{{ item }}</button>
            </li>
        </ul>
    </div>
</template>

<style lang="scss" scoped>
.analytics-select-container {
    position: relative;

    @media (max-width: 850px) {
        width: 100%;
    }
}

.analytics-select__list {
    position: absolute;
    top: 110%;
    right: 0;
    z-index: 20;
    min-width: 100%;
    padding: .8rem 0;
    border-radius: 15px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    background-color: rgba(#1B1B1B, .95);
}

.analytics-select__option {
    width: 100%;
    padding: .8rem 1.71rem;
    text-align: left;
    font-size: 1.54rem;
    opacity: .7;

    &:hover,
    &--active {
        opacity: 1;
        background-color: rgba(255, 255, 255, .08);
    }

    @media (max-width: 850px) {
        font-size: 15px !important;
    }
}

.analytics-select {
    background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
    border-radius: 15px;
    padding: 1.11rem 1.71rem;

    display: flex;
    flex-flow: row;
    align-items: center;
    gap: 1.34rem;

    border: 1px solid rgba(255, 255, 255, 0.2);

    @media (max-width: 850px) {
        min-width: 100%;
        justify-content: space-between;
        padding: 1.83rem 2.81rem;
    }
    .text {
        font-weight: 500;
        font-size: 1.71rem;
        line-height: 2rem;

        @media (max-width: 850px) {
            font-size: 2.81rem;
            line-height: 3.38rem;
        }
    }
    .img {
        transform: rotate(180deg);
    }
}
</style>