<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{ (e: 'picked', emoji: string): void }>();

const emojis = ['🦁', '🍂', '😫', '😬', '😭', '😰', '🔥', '👍'];
const isOpen = ref(false);
</script>

<template>
    <div class="emojis-picker" :class="{ 'emojis-picker--open': isOpen }" @mouseleave="isOpen = false">
        <button type="button" class="emojis-picker__icon" aria-label="Add an emoji" :aria-expanded="isOpen" @click.stop="isOpen = !isOpen">
            <img class="emojis-picker__icon-img"  src="@/assets/svg/smileCycle.svg" alt=""/>
        </button>
        <div class="emojis-picker__picker">
            <button v-for="emoji in emojis" :key="emoji" type="button" class="emojis-picker__emoji" @click.stop="emit('picked', emoji); isOpen = false">{{ emoji }}</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.emojis-picker {
    position: relative;
    &__icon-img {
        max-width: 100%;
        max-height: 100%;
    }
    &__icon:hover + &__picker,
    &--open &__picker {
        display: flex;
        flex-flow: row;
        gap: 1rem;
    }
    &__picker {
        background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 8px;

        padding: 0.5rem 1rem;

        position: absolute;
        top: -4.2rem;
        z-index: 10;
        left: 0;
        
        display: none;
    }
    &__emoji {
        font-size: 1.8rem;
    }
    &__picker:hover {
        display: flex;
        flex-flow: row;
        gap: 1rem;
    }
}
</style>