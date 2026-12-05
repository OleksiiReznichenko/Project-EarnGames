<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useWalletStore } from '@/stores/wallet';
import { useBaseStore } from '@/stores/index';
import { useCoursesList } from '@/stores/courseList';

const router = useRouter();
const walletStore = useWalletStore();
const baseStore = useBaseStore();
const { isConnected } = storeToRefs(walletStore);
const error = ref('');
const courseList = useCoursesList();

// THE DEMO WALLET IS LOCAL, NO EXTENSIONS OR KEYS ARE USED
const submit = (): void => {
    if (!isConnected.value) {
        error.value = 'Connect the demo wallet first.';
        return;
    }
    const course = courseList.choosenCourse;
    const result = courseList.enrol();
    if (!result.ok) {
        error.value = result.message;
        return;
    }
    baseStore.notify('Academy', result.message);
    router.push(course?.link ?? '/academy');
};
</script>

<template>
    <div class="join">
        <div class="join__header">
            <h2 class="join__header__title join-title">Wallet connect</h2>
            <span class="join__header__text join-text">Connect the demo wallet to confirm your place. It is a fictional wallet that exists only in this browser.</span>
        </div>
        <div class="join__search">
            <span class="join__search__title join-sub-title">Wallet</span>
            <div class="join__search__input join-input join__wallet">
                <span>{{ isConnected ? 'Demo wallet connected' : 'No wallet connected' }}</span>
                <button v-if="!isConnected" type="button" class="join__wallet__button" @click="walletStore.connect(); error = ''">Connect demo wallet</button>
            </div>
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="join__buttons">
            <router-link :to="{ name: 'joinCourseThird' }" class="join__buttons__back back-button">Back</router-link>
            <button type="button" class="join__buttons__next next-button btn-purple" @click="submit">Submit</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.join__wallet {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    line-height: 1.3 !important;

    &__button {
        font-size: 1.54rem;
        color: var(--color-purple-light);
        text-decoration: underline;
        white-space: nowrap;
    }
}
</style>
