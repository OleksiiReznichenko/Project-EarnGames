<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useGuildList } from '@/stores/guildList';

const guildList = useGuildList();
const { joinDraft } = storeToRefs(guildList);

// CHECK THE STEP BEFORE GOING FURTHER
const error = ref('');
const router = useRouter();

const goNext = (): void => {
    const message = guildList.getJoinError(3);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'FourthJoin' });
};

</script>

<template>
    <div class="join">
        <div class="join__header">
            <h2 class="join__header__title join-title">Assets</h2>
            <span class="join__header__text join-text">Fictional values in demo dollars, nothing is locked</span>
        </div>
        <div class="join__search">
            <label for="guild-assets" class="join__search__title join-sub-title">Total assets value</label>
            <input id="guild-assets" v-model="joinDraft.assets" type="text" inputmode="decimal" autocomplete="off" class="join__search__input join-input">
            <label for="guild-stake" class="join__search__title join-sub-title">Assets stake</label>
            <input id="guild-stake" v-model="joinDraft.stake" type="text" inputmode="decimal" autocomplete="off" class="join__search__input join-input">
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="join__buttons">
            <router-link :to="{ name: 'SecondJoin' }" class="join__buttons__back back-button">Back</router-link>
            <button type="button" class="join__buttons__next next-button btn-purple" @click="goNext">Next</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.join {
    &__header {
        display: flex;
        flex-direction: column;
        margin-bottom: 5.1rem;
    }

    &__search {
        display: flex;
        flex-direction: column;

        &__input {
            margin-bottom: 1.71rem; 
        }
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 0.85rem;
    }
}
</style>
