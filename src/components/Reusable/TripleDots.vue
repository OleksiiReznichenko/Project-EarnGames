<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const emit = defineEmits(['edit', 'remove']);

const container = ref<HTMLElement | null>(null);
const sortDropdownOpenIndicator = ref<boolean>(false);
const isConfirming = ref(false);

const closeDropdown = (): void => {
    sortDropdownOpenIndicator.value = false;
    isConfirming.value = false;
};

const toggleDropdown = (): void => {
    if (sortDropdownOpenIndicator.value) {
        closeDropdown();
    } else {
        sortDropdownOpenIndicator.value = true;
    }
};

const edit = () => {
    emit('edit');
    closeDropdown();
};

// ASK ONCE MORE BEFORE REMOVING
const remove = () => {
    if (!isConfirming.value) {
        isConfirming.value = true;
        return;
    }
    emit('remove');
    closeDropdown();
};

const handleClick = (event: Event) => {
    if (sortDropdownOpenIndicator.value && !container.value?.contains(event.target as Node)) {
        closeDropdown();
    }
}

onMounted(() => {
    window.addEventListener('click', handleClick)
});

onUnmounted(() => {
    window.removeEventListener('click', handleClick)
})
</script>

<template>
    <div ref="container" class="triple-dots">
        <button type="button" aria-label="Post actions" :aria-expanded="sortDropdownOpenIndicator" @click="toggleDropdown">
            <img src="@/assets/svg/threeDots.svg" alt="" />
        </button>
        <div :class="!sortDropdownOpenIndicator ? 'closed' : ''" :inert="!sortDropdownOpenIndicator" class="triple-dots__menu">
            <button type="button" class="triple-dots__button" @click="remove">{{ isConfirming ? 'Confirm delete' : 'Delete a post' }}</button>
            <button type="button" class="triple-dots__button" @click="edit">Edit</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>

.triple-dots {
    position: relative;
    &__menu {
        position: absolute;
        z-index: 100;
        padding: 1.5rem 0;

        background: #61605e;
        backdrop-filter: blur(109.5px);
        border-radius: 10px;
        

        top: 3.27rem;
        right: -1rem;

        display: flex;
        flex-flow: column;
        transition: all .3s;
    }
    &__button {
        font-weight: 500;
        font-size: 1.54rem;
        line-height: 140%;
        white-space: nowrap;
        text-align: left;
        width: 20rem;
        padding: 1rem 2rem;
        border-radius: .5rem;

        @media only screen and (max-width: 850px) {
            font-size: 14px;
        }
    }
    &__button:hover {
        background-color: rgba(255, 255, 255, 0.18);
    }

}
</style>