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
    const message = guildList.getFormError(1);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'SecondForm' });
};
</script>

<template>
    <div class="form">
        <div class="form__header">
            <h2 class="form__header__title form-title">Let's start with description</h2>
            <span class="form__header__text form-text">Please fill in the details of your guild</span>
        </div>
        <div class="form__search">
            <label for="form-name" class="form__search__title form-sub-title">Guild name</label>
            <input id="form-name" v-model="formDraft.name" type="text" autocomplete="off" class="form__search__input form-input" maxlength="30">
            <label for="form-description" class="form__search__title form-sub-title">Description</label>
            <input id="form-description" v-model="formDraft.description" type="text" autocomplete="off" class="form__search__input form-input" maxlength="200">
        </div>
        <div class="form__search">
            <h3 class="form__search__sub-title">Describe the mission, vision and values</h3>
            <label for="form-mission" class="form__search__title form-sub-title">Mission</label>
            <input id="form-mission" v-model="formDraft.mission" type="text" autocomplete="off" class="form__search__input form-input" maxlength="200">
            <label for="form-vision" class="form__search__title form-sub-title">Vision</label>
            <input id="form-vision" v-model="formDraft.vision" type="text" autocomplete="off" class="form__search__input form-input" maxlength="200">
            <label for="form-values" class="form__search__title form-sub-title">Values</label>
            <input id="form-values" v-model="formDraft.values" type="text" autocomplete="off" class="form__search__input form-input" maxlength="200">
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="form__buttons">
            <button type="button" class="form__buttons__next next-button btn-purple" @click="goNext">Next</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.form {
    &__header {
        display: flex;
        flex-direction: column;
        margin-bottom: 4.3rem;
    }

    &__search {
        display: flex;
        flex-direction: column;

        &__sub-title {
            font-weight: 600;
            font-size: 1.9rem;
            line-height: 85%;
            margin: 4.3rem 0 1.7rem;
        }

        &__title {
            margin-top: 1.71rem;
        }
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 2.56rem;

        @media only screen and (max-width: 850px) {
            margin-top: 5rem;
        }
    }
}
</style>
