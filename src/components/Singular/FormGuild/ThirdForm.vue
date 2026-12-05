<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useGuildList } from '@/stores/guildList';

const router = useRouter();
const guildList = useGuildList();
const { formDraft } = storeToRefs(guildList);

// CHECK THE STEP BEFORE GOING FURTHER
const error = ref('');

const goNext = (): void => {
    const message = guildList.getFormError(3);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'FourthForm' });
};
</script>

<template>
    <div class="form">
        <div class="form__header">
            <h2 class="form__header__title form-title">Define a strategy</h2>
            <span class="form__header__text form-text">Tell us about the assets and other details, fictional values are fine</span>
        </div>
        <div class="form__search">
            <div class="form__search__box">
                <label for="form-staked" class="form__search__title form-sub-title">Assets staked</label>
            <input id="form-staked" v-model="formDraft.assetsStaked" type="text" autocomplete="off" class="form__search__input form-input" inputmode="decimal">
            </div>
            <div class="form__search__box">
                <label for="form-support" class="form__search__title form-sub-title">Current support</label>
            <input id="form-support" v-model="formDraft.currentSupport" type="text" autocomplete="off" class="form__search__input form-input" maxlength="100">
            </div>
            <div class="form__search__box">
                <label for="form-needed" class="form__search__title form-sub-title">Assets needed</label>
            <input id="form-needed" v-model="formDraft.assetsNeeded" type="text" autocomplete="off" class="form__search__input form-input" inputmode="decimal">
            </div>
            <div class="form__search__box">
                <label for="form-headcount" class="form__search__title form-sub-title">Max headcount</label>
            <input id="form-headcount" v-model="formDraft.headcount" type="text" autocomplete="off" class="form__search__input form-input" inputmode="numeric" maxlength="3">
            </div>
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="form__buttons">
            <router-link :to="{ name: 'SecondForm' }" class="form__buttons__back back-button">Back</router-link>
            <button type="button" class="form__buttons__next next-button btn-purple" @click="goNext">Next</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.form {
    &__header {
        display: flex;
        flex-direction: column;
        margin-bottom: 5.1rem;

        @media only screen and (max-width: 850px) {
            margin-bottom: 3rem;
        }
    }

    &__search {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2.66rem;

        @media only screen and (max-width: 850px) {
            grid-template-columns: 1fr;
        }

        &__input {
            margin-top: 1.71rem;
        }
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 2.6rem;

        @media only screen and (max-width: 850px) {
            margin-top: 5rem;
        }
    }

    
}
</style>
