<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useBaseStore } from '@/stores/index';
import Notification from '@/components/Reusable/App/Notification.vue';

const baseStore = useBaseStore();
const { toasts } = storeToRefs(baseStore);
</script>

<template>
    <div class="toasts" role="status" aria-live="polite">
        <TransitionGroup name="toast" tag="ul" class="list">
            <Notification
                v-for="toast in toasts"
                :key="toast.id"
                class="toast"
                :class="{ 'toast-error': toast.isError }"
                :icon="toast.isError ? '/svg/filter.svg' : '/svg/staking.svg'"
                :title="toast.title"
                :description="toast.description"
                important-description=""
                @click="baseStore.closeToast(toast.id)"
            />
        </TransitionGroup>
    </div>
</template>

<style lang="scss" scoped>
.toasts {
    position: fixed;
    top: 9rem;
    right: 2rem;
    z-index: 2000000;
    width: 34rem;
    max-width: calc(100vw - 32px);
    pointer-events: none;

    @media only screen and (max-width: 850px) {
        top: auto;
        bottom: 6rem;
        right: 16px;
        width: 300px;
    }

    .list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .toast {
        cursor: pointer;
        border-radius: 1rem;
        border-left: 3px solid var(--color-yellow);
        background-color: rgba(#1B1B1B, .92);
        filter: drop-shadow(0 0 2rem rgba(0, 0, 0, .3));
        pointer-events: auto;
    }

    .toast-error {
        border-left-color: #FF8A80;
    }
}

.toast-enter-active,
.toast-leave-active {
    transition: all .3s;
}

.toast-enter-from,
.toast-leave-to {
    opacity: 0;
    transform: translateX(2rem);
}
</style>
