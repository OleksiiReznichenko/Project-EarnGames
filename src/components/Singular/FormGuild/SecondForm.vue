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
    const message = guildList.getFormError(2);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'ThirdForm' });
};

// CATEGORY BUTTONS DATA
const data = ['Gamers', 'Devs', 'Traders', 'Creatives', 'Investors'];
</script>

<template>
    <div class="form">
        <div class="form__header">
            <h2 class="form__header__title form-title">Select a category</h2>
            <span class="form__header__text form-text">Please select the guild category</span>
        </div>
        <div class="form__category-select" role="radiogroup" aria-label="Category">
            <button v-for="item in data" :key="item" type="button" role="radio" :aria-checked="formDraft.category === item" class="form__category-select__button"
                :class="[item, { selected: formDraft.category === item }]" @click="formDraft.category = item">{{ item }}</button>
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="form__buttons">
            <router-link :to="{ name: 'FirstForm' }" class="form__buttons__back back-button">Back</router-link>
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
        display: flex;
        flex-direction: column;
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 3.42rem;
    }

    &__category-select {
        margin-top: 5.2rem;
        display: flex;
        flex-direction: column;
        gap: 1.71rem;

        @media only screen and (max-width: 850px) {
            margin-top: 0;
            gap: 1rem;
        }

        &__button {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 15px;
            padding: 2.84rem 0 2.84rem 9rem;
            text-align: start;
            background-position: left;
            background-repeat: no-repeat;
            background-size: 8.17rem;
            border: 1px solid rgba(255, 255, 255, 0.5);
            font-weight: 600;
            font-size: 1.71rem;
            line-height: 85%;

            &:hover {
                border-color: rgba(184, 94, 255, 0.4);
            }

            &.selected {
                border-color: rgba(184, 94, 255, 1);
            }

            &.Gamers {
                background-image: url('@/assets/img/FormGuild/gamers.png');
            }

            &.Devs {
                background-image: url('@/assets/img/FormGuild/devs.png');
            }

            &.Traders {
                background-image: url('@/assets/img/FormGuild/traders.png');
            }

            &.Creatives {
                background-image: url('@/assets/img/FormGuild/creatives.png');
            }

            &.Investors {
                background-image: url('@/assets/img/FormGuild/investors.png');
            }
        }
    }
}
</style>
