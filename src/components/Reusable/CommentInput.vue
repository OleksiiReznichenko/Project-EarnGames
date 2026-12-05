<script setup lang="ts">
import { ref, toRefs, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserStore } from '@/stores/user';
import EmojisPicker from './EmojisPicker.vue';

const props = defineProps({
    isEdit: Boolean,
    text: String,
    placeholder: {
        type: String,
        default: 'Write a comment'
    },
    label: {
        type: String,
        default: 'Comment'
    }
});

const emit = defineEmits<{
    (e: 'submit', text: string): void,
    (e: 'update:text', text: string): void,
}>();

const { isEdit, text } = toRefs(props);
const { user } = storeToRefs(useUserStore());

const input = ref<HTMLInputElement | HTMLTextAreaElement | null>(null);
const localText = ref('');

const focus = () => {
    input.value?.focus();
};

watch([isEdit, text], () => {
    localText.value = isEdit.value ? text?.value ?? '' : '';
}, { immediate: true });

watch(localText, value => emit('update:text', value));

const emojiPicked = (emoji: string): void => {
    localText.value += emoji;
    focus();
};

// SEND WITH ENTER, THE PARENT CLEARS NOTHING ITSELF
const submit = (): void => {
    if (isEdit.value) return;
    emit('submit', localText.value);
};

const clear = (): void => {
    localText.value = '';
};

defineExpose({ clear, focus });
</script>

<template>
    <div 
        class="comment-input" 
        @click="focus" 
        :class="isEdit ? 'comment-input--edit' : ''"
        >
        <div class="comment-input__left">
            <div v-if="!isEdit" class="comment-input__image-container desktop">
                <img class="comment-input__image" :src="user.avatar" alt=""/>
            </div>
            <textarea 
                v-if="isEdit"
                ref="input"
                class="comment-input__input" 
                :class="isEdit ? 'comment-input__input--edit' : ''"
                :placeholder="props.placeholder"
                :aria-label="props.label"
                maxlength="500"
                v-model="localText"
            ></textarea>
            <input 
                v-if="!isEdit"
                ref="input"
                class="comment-input__input" 
                type="text" 
                :placeholder="props.placeholder"
                :aria-label="props.label"
                maxlength="500"
                enterkeyhint="send"
                v-model="localText"
                @keydown.enter.prevent="submit"
            />
        </div>
        <div class="comment-input__icons">
            <div class="comment-input__icon">
                <EmojisPicker @picked="emojiPicked" />
            </div>
            <button v-if="!isEdit" type="button" class="comment-input__send" aria-label="Send" @click.stop="submit">
                <img class="comment-input__icon" src="@/assets/svg/send.svg" alt="" />
            </button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.comment-input__send {
    display: flex;
    align-items: center;
}

.comment-input {
    display: flex;
    flex-flow: row;
    align-items: center;
    justify-content: space-between;
    gap: 2.11rem;
    padding: 2rem 3.38rem;
    width: 100%;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.2);

    @media (min-width: 850px) {
        padding: 1.28rem 3rem;
        background: linear-gradient(90.33deg, rgba(0, 0, 0, 0.094) 0.24%, rgba(0, 0, 0, 0.049) 94.13%);
    }
    &--edit {
        align-items:flex-start;
    }
    &__left {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 1.28rem;
        width: 100%;

        @media (min-width: 850px) {
            min-height: 100%;
        }
    }
    &__input {
        width: 100%;
        height: 100%;
        align-items: center;

        font-size: 2.25rem;
        line-height: 140%;

        @media (min-width: 850px) {
            font-size: 1.54rem;
        }

    }
    &__input--edit {
        @media (min-width: 850px) {
            height: 10rem;
        }
    }
    &__image {
        width: 2.57rem;
        height: 2.57rem;
        border-radius: 100%;
    }
    &__image-container {
        cursor: pointer;
        width: 2.57rem;
        height: 2.57rem;
        border-radius: 100%;
    }
    &__input::placeholder {
        font-weight: 700;
        font-size: 2.25rem;
        line-height: 140%;


        @media (min-width: 850px) {
            font-size: 1.54rem;
            vertical-align: top;
        }
    }
    &__icons {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
    }
    &__icon {
        width: 3.38rem;
        height: 3.38rem;

        @media (min-width: 850px) {
            width: 2rem;
            height: 2rem;
        }
    }
}
</style>