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
    const message = guildList.getJoinError(2);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'ThirdJoin' });
};

</script>

<template>
    <div class="join">
        <div class="join__header">
            <h2 class="join__header__title join-title">Tell us about your purpose</h2>
            <span class="join__header__text join-text">Why do you want to join this guild?</span>
        </div>
        <div class="join__search">
            <label for="guild-purpose" class="join__search__title join-sub-title">Purpose</label>
            <input id="guild-purpose" v-model="joinDraft.purpose" type="text" maxlength="200" autocomplete="off" class="join__search__input join-input">
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="join__buttons">
            <router-link :to="{ name: 'FirstJoin' }" class="join__buttons__back back-button">Back</router-link>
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
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 3.42rem;
    }
}
</style>
