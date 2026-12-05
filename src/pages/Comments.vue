<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Comment from '@/components/Reusable/Comment.vue';
import CommentInput from '@/components/Reusable/CommentInput.vue';
import type { Comment as CommentType } from '@/stores/comments';
import { useCommentsStore } from '@/stores/comments';
import { useBaseStore } from '@/stores/index';

const route = useRoute();
const router = useRouter();
const commentsStore = useCommentsStore();
const baseStore = useBaseStore();

// COMMENTS OF THE CARD FROM THE URL
const cardId = computed(() => typeof route.query.card === 'string' ? route.query.card : 'post:news-1');
const threads = computed(() => commentsStore.getThreads(cardId.value));
const amount = computed(() => commentsStore.getAmount(cardId.value));

const replyTo = ref<CommentType | null>(null);
const input = ref<InstanceType<typeof CommentInput> | null>(null);

const goBack = (): void => {
    if (window.history.state?.back) {
        router.back();
    } else {
        router.push('/streamList');
    }
};

const reply = (comment: CommentType): void => {
    replyTo.value = comment;
    input.value?.focus();
};

const submit = (text: string): void => {
    const thread = replyTo.value ? threads.value.find(item => item.comments.some(comment => comment.id === replyTo.value?.id)) : null;
    const result = commentsStore.addComment(cardId.value, text, thread?.id ?? null, replyTo.value?.name ?? null);

    if (!result.ok) {
        baseStore.notify('Comment', result.message, true);
        return;
    }
    replyTo.value = null;
    input.value?.clear();
};

const removeComment = (comment: CommentType): void => {
    baseStore.notifyResult('Comment', commentsStore.removeComment(cardId.value, comment.id));
};
</script>

<template>
    <div class="open-comment-page">
        <section class="open-comment-page__header inner-container">
            <button type="button" aria-label="Back" @click="goBack">
                <img src="@/assets/svg/arrowWhite.svg" alt="" class="open-comment-page__arrow">
            </button>
            <h1 class="open-comment-page__title">Comments</h1>
            <span></span>
        </section>
        <div class="open-comment-page__line">
        </div>
        <div class="open-comment-page__comments inner-container">
            <span class="open-comment-page__comment-amount">{{ amount }} {{ amount === 1 ? 'Comment' : 'Comments' }}</span>
            <div class="open-comment-page__comment-section" v-for="thread in threads" :key="thread.id">
                <Comment 
                    class="open-comment-page__comment" 
                    :class=" item.replied ? 'open-comment-page__comment-reply' : ''"
                    v-for="item in thread.comments" 
                    :key="item.id"
                    :comment="item"
                    @reply="reply"
                    @remove="removeComment"
                />
            </div>
        </div>
        <div class="open-comment-page__write">
            <CommentInput ref="input" :placeholder="replyTo ? `Reply to ${replyTo.name}` : 'Write a comment'" @submit="submit" />
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.open-comment-page {
    background: #000000;
    padding: 8.92rem 0 2.81rem;
    min-height: 100vh;

    display: flex;
    flex-flow: column;

    .inner-container {
        @include width-restriction;
    }
    &__header {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
    }
    &__arrow {
        transform: rotate(-90deg);
    }
    &__title {
        font-family: 'DELIRIUM';
        font-style: normal;
        font-weight: 400;
        font-size: 6.76rem;
        line-height: 6.76rem;
    }
    &__line {
        margin-top: 1.41rem;
        opacity: 0.3;
        border-top: 1px solid #B7B7B7;
    }
    &__comments {
        padding: 2.11rem 0 ;
        display: flex;
        flex-flow: column;
    }
    &__comment-amount {
        font-weight: 400;
        font-size: 2.25rem;
        line-height: 140%;
        opacity: 0.7;
    }
    &__comment-section {
        margin-top: 3.38rem;
        display: flex;
        flex-flow: column;
        gap: 3.1rem;
    }
    &__comment-reply {
        margin-left: 6.34rem;
    }
    &__write {
        margin-top: auto;
    }
}
</style>