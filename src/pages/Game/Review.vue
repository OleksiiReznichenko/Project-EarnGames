<script setup lang="ts">
import { computed, ref, type PropType } from 'vue';
import type { Game } from '@/typing/game';
import { getGameReviews } from '@/data/games';
import { useDemoStore } from '@/stores/demo';
import SortSelection from '@/components/Reusable/game/SortSelect.vue';
import GameComment from '@/components/Reusable/CommentCard.vue';
import GameMakeCommentVue from '@/components/Singular/game/GameMakeComment.vue';

const props = defineProps({
    game: {
        type: Object as PropType<Game>,
        required: true
    }
});

const demoStore = useDemoStore();

const sortOptions = ['Newest', 'Highest rating', 'Lowest rating'];
const sortType = ref('Newest');
const amount = ref(3);

// FICTIONAL REVIEWS AND THE REVIEW OF THE DEMO USER
const reviews = computed(() => {
    const own = demoStore.reviews
        .filter(item => item.gameId === props.game.id)
        .map(item => ({ id: `own-${item.gameId}`, name: demoStore.profile.username, rating: item.rating, date: item.date, text: item.text, img: demoStore.profile.avatar }));
    const list = [...own, ...getGameReviews(props.game).map(item => ({ ...item, img: '/img/GameCommentUser.png' }))];

    if (sortType.value === 'Highest rating') return list.sort((a, b) => b.rating - a.rating);
    if (sortType.value === 'Lowest rating') return list.sort((a, b) => a.rating - b.rating);
    return list.sort((a, b) => b.date.localeCompare(a.date));
});
</script>

<template>
    <div class="page page-game-review">
        <h2 class="page-game-review__about">Recent reviews</h2>
        <SortSelection class="page-game-review__select" :options="sortOptions" v-model="sortType" />
        <div class="page-game-review__comments">
            <GameComment
                v-for="item in reviews.slice(0, amount)"
                :key="item.id"
                :card-id="`review:${item.id}`"
                :name="item.name"
                :img="item.img"
                :text="item.text"
                :subtitle="`${'★'.repeat(item.rating)}${'☆'.repeat(5 - item.rating)}  ${item.date}`"
            />
        </div>
        <button v-if="amount < reviews.length" type="button" class="page-game-review__load-more btn-white" @click="amount = reviews.length">See more</button>
        <div class="write-review-block">
            <h2 class="page-game-review__write-review-title">Write a review</h2>
            <GameMakeCommentVue :game="props.game" />
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.page-game-review {
    @include width-restriction;
    padding: 5.64rem 0;
    @media (min-width: 850px) {
        padding: 0 20%;
    }
    &__about {
        font-weight: 600;
        font-size: 4.51rem;
        line-height: 5.49rem;
        @media (min-width: 850px) {
            font-size: 3.42rem;
        }
    }
    &__select {
        margin-top: 4.22rem;
        @media (min-width: 850px) {
            margin-top: 3.55rem;
        }
    }
    &__comments {
        margin-top: 3.52rem;
        display: flex;
        flex-flow: column;
        gap: 2.81rem;
        @media (min-width: 850px) {
            margin-top: 1.7rem;
        }
    }
    &__load-more {
        margin: 4.22rem auto 0;
        display: flex;
    }
    .write-review-block {
        margin-top: 8rem;
    }
    &__write-review-title {
        font-weight: 600;
        font-size: 4.51rem;
        line-height: 5.5rem;
        color: var(--color-white);
        margin-bottom: 3rem;

        // margin-top: 5.63rem;
        display: block;
        @media (min-width: 850px) {
            font-size: 3.42rem;
        }
    }
    &__make-comment {
        margin-top: 2rem;
    }
}
</style>