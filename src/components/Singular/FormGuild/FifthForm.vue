<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useGuildList } from '@/stores/guildList';
import { useBaseStore } from '@/stores/index';

const router = useRouter();
const guildList = useGuildList();
const baseStore = useBaseStore();
const { formDraft } = storeToRefs(guildList);

// CHECK THE STEP BEFORE GOING FURTHER
const error = ref('');

const goNext = (): void => {
    const message = guildList.getFormError(5);
    if (message) {
        error.value = message;
        return;
    }
    const result = guildList.form();
    if (!result.ok) {
        error.value = result.message;
        return;
    }
    baseStore.notify('Guilds', result.message);
    router.push('/leaderboard/guild');
};
</script>

<template>
    <div class="form">
        <div class="form__header">
            <h2 class="form__header__title form-title">Specify the minimal value</h2>
            <span class="form__header__text form-text">Specify the minimal value in demo dollars to be locked for the guild to form. Nothing is charged.</span>
        </div>
        <div class="form__search">
            <label for="form-minimal" class="form__search__title form-sub-title">Minimal value</label>
            <input id="form-minimal" v-model="formDraft.minimalValue" type="text" autocomplete="off" class="form__search__input form-input" inputmode="decimal">
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="form__buttons">
            <router-link :to="{ name: 'FourthForm' }" class="form__buttons__back back-button">Back</router-link>
            <button type="button" class="form__buttons__next next-button btn-purple" @click="goNext">Form guild</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.form {
    &__header {
        display: flex;
        flex-direction: column;
        margin-bottom: 5.1rem;
    }

    &__search {
        display: flex;
        flex-direction: column;
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 3.42rem;
    }
}
</style>
