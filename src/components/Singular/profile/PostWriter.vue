<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useProfileStore } from '@/stores/profile';
import { useUserStore } from '@/stores/user';
import { useBaseStore } from '@/stores/index';

const emit = defineEmits(['open']);

const profileStore = useProfileStore();
const baseStore = useBaseStore();
const { user } = storeToRefs(useUserStore());
const text = ref('');

// ON DESKTOP THE POST IS WRITTEN HERE, ON MOBILE A SEPARATE SCREEN OPENS
const open = (): void => {
    if (window.innerWidth < 850) emit('open');
};

const publish = (): void => {
    const result = profileStore.addPost(text.value);
    if (!result.ok) {
        baseStore.notify('Post', result.message, true);
        return;
    }
    text.value = '';
    baseStore.notify('Post', result.message);
};
</script>

<template>
    <form class="post-writer" @click="open" @submit.prevent="publish">
        <img class="post-writer__user-img desktop" :src="user.avatar" alt=""/>
        <label for="post-writer" class="visually-hidden">New post</label>
        <input id="post-writer" v-model="text" class="post-writer__input" placeholder="What is new with you?" maxlength="1000" enterkeyhint="send" />
        <div class="post-writer__actions">
            <button type="submit" class="post-writer__send" aria-label="Publish">
                <img class="post-writer__icon" src="@/assets/svg/send.svg" alt="" />
            </button>
        </div>
    </form>
</template>

<style lang="scss" scoped>
.post-writer__send {
    display: flex;
}

.post-writer {
    background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
    border-radius: 14px;
    width: 100%;
    padding: 2rem 3.38rem;
    border: 1px solid rgba(255, 255, 255, 0.2);

    display: flex;
    flex-flow: row;
    justify-content: space-between;
    align-items: center;

    @media (min-width: 850px) {
        background: transparent;

        padding: 1.54rem 3rem;
    }
    &__user-img {
        width: 3.24rem;
        height: 3.24rem;
        border-radius: 100%;
        @media (min-width: 850px) {
            width: 2.56rem;
            height: 2.56rem;
        }
    }
    &__input {
        width: 100%;
        min-height: 100%;
        @media (min-width: 850px) {
            margin-left: 1.28rem;
        }
    }
    &__input::placeholder {
        font-weight: 400;
        font-size: 2.25rem;
        line-height: 140%;
        opacity: 1;
        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__actions {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
    }
    &__icon {
        width: 3.24rem;
        height: 3.24rem;
        @media (min-width: 850px){
            width: 1.71rem;
            height: 1.71rem;
        }
    }

}
</style>