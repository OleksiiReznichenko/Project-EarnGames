<script setup lang="ts">
import { computed, ref, watch, type PropType } from 'vue';
import { storeToRefs } from 'pinia';
import type { Game } from '@/typing/game';
import { useDemoStore } from '@/stores/demo';
import { useUserStore } from '@/stores/user';
import { useBaseStore } from '@/stores/index';

const props = defineProps({
    game: {
        type: Object as PropType<Game>,
        required: true
    }
});

const demoStore = useDemoStore();
const baseStore = useBaseStore();
const { user } = storeToRefs(useUserStore());

// ONE REVIEW PER GAME, A NEW ONE REPLACES THE PREVIOUS
const ownReview = computed(() => demoStore.reviews.find(item => item.gameId === props.game.id));
const rating = ref(0);
const text = ref('');

watch(ownReview, review => {
    rating.value = review?.rating ?? 0;
    text.value = review?.text ?? '';
}, { immediate: true });

const publish = (): void => {
    if (!rating.value) {
        baseStore.notify('Review', 'Choose a rating from 1 to 5 stars.', true);
        return;
    }
    if (text.value.trim().length < 3 || text.value.trim().length > 500) {
        baseStore.notify('Review', 'Write a review from 3 to 500 characters.', true);
        return;
    }

    const review = { gameId: props.game.id, rating: rating.value, text: text.value.trim(), date: new Date().toISOString().slice(0, 10) };
    demoStore.reviews = [...demoStore.reviews.filter(item => item.gameId !== props.game.id), review];
    baseStore.notify('Review', ownReview.value ? 'Your review is updated.' : 'Your review is published.');
};
</script>

<template>
    <div class="game-make-comment">
        <div class="game-make-comment__header">
            <img class="game-make-comment__img" :src="user.avatar" alt=""/>
            <div class="game-make-comment__header-right">
                <div class="game-make-comment__starts" role="radiogroup" aria-label="Rating">
                    <button
                        v-for="star in 5"
                        :key="star"
                        type="button"
                        role="radio"
                        class="game-make-comment__star"
                        :aria-checked="rating === star"
                        :aria-label="`${star} of 5`"
                        @click="rating = star"
                    >
                        <img v-if="star <= rating" src="@/assets/svg/star.svg" alt="" />
                        <img v-else src="@/assets/svg/starEmpty.svg" alt="" />
                    </button>
                </div>
                <label for="review-text" class="visually-hidden">Your review</label>
                <textarea id="review-text" v-model="text" class="game-make-comment__ask" maxlength="500" :placeholder="`What do you think about ${props.game.title}?`"></textarea>
            </div>
        </div>
    </div>
    <button type="button" class="btn-purple button-publish" @click="publish">{{ ownReview ? 'Update' : 'Publish' }}</button>
</template>

<style lang="scss" scoped>
.game-make-comment__starts {
    display: flex;
    gap: .4rem;
}

.game-make-comment__star img {
    width: 2rem;
    height: 2rem;
}

textarea.game-make-comment__ask {
    width: 100%;
    min-height: 8rem;
    margin-top: 1rem;
    color: inherit;
    font: inherit;
    background: transparent;
    border: none;
    resize: vertical;
}

.game-make-comment {
    background: linear-gradient(90.09deg, rgba(144, 55, 214, 0.1) 34.11%, rgba(144, 55, 214, 0.049) 94.32%);
    backdrop-filter: blur(8px);
    border-radius: 10px;
    padding: 2.11rem;
    height: 29rem;
    @media (min-width: 850px) {
        height: 18rem;
    }
    &__header {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
    }
    &__img {
        width: 4.22rem;
        height: 4.22rem;
        border-radius: 100%;
    }
    &__starts {
        width: 124px;
    }
    &__ask {
        font-weight: 400;
        // font-size: 2.25rem;
        line-height: 140%;
    }
    &__header-right {
        display: flex;
        flex-flow: column;
        gap: 2.25rem;
    }
}

.button-publish {
    display: block;
    margin-left: auto;
    margin-top: .75rem;

    @media only screen and (max-width: 850px) {
        margin: 0 auto;
        margin-top: 1.25rem;
    }
}
</style>