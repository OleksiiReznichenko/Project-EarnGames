<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useDemoStore } from '@/stores/demo';
import { useBaseStore } from '@/stores/index';

const NOTICE_KEY = 'earn-games-demo-notice';

const demoStore = useDemoStore();
const baseStore = useBaseStore();

// THE NOTICE IS OPENED ON THE FIRST VISIT ONLY
const isOpen = ref(false);
const isConfirming = ref(false);

onMounted(() => {
    try {
        isOpen.value = localStorage.getItem(NOTICE_KEY) !== 'closed';
    } catch {
        isOpen.value = true;
    }
});

const toggle = (): void => {
    isOpen.value = !isOpen.value;
    isConfirming.value = false;
    try {
        localStorage.setItem(NOTICE_KEY, 'closed');
    } catch {
        // NOTHING TO REMEMBER
    }
};

const reset = (): void => {
    if (!isConfirming.value) {
        isConfirming.value = true;
        return;
    }
    demoStore.resetDemo();
    isConfirming.value = false;
    baseStore.notify('Demo reset', 'The original fictional data is restored.');
};
</script>

<template>
    <aside class="demo-notice" :class="{ 'demo-notice-open': isOpen }" aria-label="Demo information">
        <div v-if="isOpen" id="demo-notice-panel" class="panel">
            <p class="text">
                A restored frontend project. All data is fictional, payments and wallets are simulated and nothing leaves your browser.
            </p>
            <div class="buttons">
                <button type="button" class="reset" @click="reset">{{ isConfirming ? 'Confirm reset' : 'Reset demo' }}</button>
                <button v-if="isConfirming" type="button" class="cancel" @click="isConfirming = false">Cancel</button>
            </div>
        </div>
        <button type="button" class="opener" :aria-expanded="isOpen" aria-controls="demo-notice-panel" @click="toggle">
            {{ isOpen ? 'Hide' : 'Demo' }}
        </button>
    </aside>
</template>

<style lang="scss" scoped>
.demo-notice {
    position: fixed;
    left: 16px;
    bottom: 16px;
    z-index: 900000;
    display: flex;
    align-items: flex-end;
    gap: .8rem;
    max-width: calc(100vw - 32px);

    .panel {
        width: 30rem;
        max-width: calc(100vw - 100px);
        padding: 1.4rem 1.6rem;
        border-radius: 1rem;
        background-color: rgba(#1B1B1B, .92);
        filter: drop-shadow(0 0 2rem rgba(0, 0, 0, .3));

        @media only screen and (max-width: 850px) {
            width: 260px;
        }
    }

    .text {
        font-size: 1.35rem;
        line-height: 1.45;
        color: var(--color-white);

        @media only screen and (max-width: 850px) {
            font-size: 12px;
        }
    }

    .buttons {
        display: flex;
        gap: 1rem;
        margin-top: 1.2rem;
    }

    .reset,
    .cancel {
        font-size: 1.3rem;
        padding: .6rem 1.4rem;
        border-radius: .6rem;

        @media only screen and (max-width: 850px) {
            font-size: 12px;
        }
    }

    .reset {
        background-color: #9037D6;

        &:hover {
            background-color: color.adjust(#9037D6, $lightness: -10%);
        }
    }

    .cancel {
        background-color: rgba(255, 255, 255, .1);
    }

    .opener {
        font-size: 1.2rem;
        font-weight: 600;
        letter-spacing: .05em;
        text-transform: uppercase;
        padding: .6rem 1.2rem;
        border-radius: 50rem;
        color: var(--color-black);
        background-color: var(--color-yellow);
        opacity: .85;

        &:hover {
            opacity: 1;
        }

        @media only screen and (max-width: 850px) {
            font-size: 11px;
        }
    }
}
</style>
