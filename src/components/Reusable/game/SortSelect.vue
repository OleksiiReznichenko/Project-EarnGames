<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '@/stores/game';
import { GameSortBY } from '@/typing/game';

// WITHOUT PROPS THE GAME LIST SORTING IS USED
const props = defineProps<{
    options?: string[],
    modelValue?: string,
}>();
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>();

const gameStore = useGameStore();
const { selectedSortType } = storeToRefs(gameStore);

const options = computed((): string[] => props.options ?? Object.values(GameSortBY));
const current = computed((): string => props.modelValue ?? selectedSortType.value);

const isOpen = ref(false);
const container = ref<HTMLElement | null>(null);

const select = (type: string): void => {
    if (props.options) {
        emit('update:modelValue', type);
    } else {
        gameStore.setSortType(type as GameSortBY);
    }
    isOpen.value = false;
};

const handleClick = (event: Event): void => {
    if (isOpen.value && !container.value?.contains(event.target as Node)) isOpen.value = false;
};

onMounted(() => window.addEventListener('click', handleClick));
onUnmounted(() => window.removeEventListener('click', handleClick));
</script>

<template>
    <div ref="container" class="game-sort-select">
        <button type="button" class="game-sort-select__sort-by" :aria-expanded="isOpen" @click="isOpen = !isOpen">
            Sort by: {{current}}
            <img class="game-sort-select__view-sort-by-arrow" :class="{ 'arrow-active': isOpen }" src="@/assets/svg/Reusable/arrow3.svg" alt="" />
        </button>
        <ul v-if="isOpen" class="game-sort-select__list dropdown">
            <li v-for="type in options" :key="type">
                <button
                    type="button"
                    class="game-sort-select__option"
                    :class="{ 'game-sort-select__option--active': type === current }"
                    @click="select(type)"
                >{{ type }}</button>
            </li>
        </ul>
    </div>
</template>

<style lang="scss" scoped> 
.game-sort-select {
    position: relative;

    &__list {
        position: absolute;
        top: 150%;
        left: 0;
        min-width: 18rem;
        padding: 1rem 0;
        border-radius: 1.2rem;
        border: 1px solid rgba(255, 255, 255, .2);
        background-color: rgba(#1B1B1B, .92);
        backdrop-filter: blur(20px);
    }

    &__option {
        width: 100%;
        text-align: left;
        font-size: 1.54rem;
        padding: .8rem 2rem;
        opacity: .7;

        &:hover,
        &--active {
            opacity: 1;
            background-color: rgba(255, 255, 255, .1);
        }
    }

    &__sort-by {
        cursor: pointer;
        font-weight: 600;
        font-size: 2.53rem;
        line-height: 85%;
        margin-right: 1rem;
        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__view-sort-by-arrow {
        margin-left: 1rem;
        width: 1.5rem;
    }
}
</style>