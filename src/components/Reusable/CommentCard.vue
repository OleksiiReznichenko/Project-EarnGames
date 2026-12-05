<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import Comment from './Comment.vue';
import type { Comment as CommentType } from '@/stores/comments';
import { useCommentsStore } from '@/stores/comments';
import { useDemoStore } from '@/stores/demo';
import { useBaseStore } from '@/stores/index';
import CommentInput from './CommentInput.vue';
import TripleDots from './TripleDots.vue';
import HeartIcon from './HeartIcon.vue';

const props = defineProps({
    // KEY OF THE COMMENTS OF THIS CARD
    cardId: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    text: {
        type: String,
        required: true
    },
    img: {
        type: String,
        default: '/img/GameCommentUser.png'
    },
    subtitle: {
        type: String,
        default: 'Last seen recently'
    },
    views: {
        type: String,
        default: ''
    },
    isPost: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits<{
    (e: 'save', text: string): void,
    (e: 'remove'): void,
}>();

const router = useRouter();
const commentsStore = useCommentsStore();
const demoStore = useDemoStore();
const baseStore = useBaseStore();

const THREADS_LIMIT = 2;

const isEditMode = ref(false);
const editText = ref(props.text);
const isAllShown = ref(false);
const replyTo = ref<CommentType | null>(null);
const input = ref<InstanceType<typeof CommentInput> | null>(null);

const threads = computed(() => commentsStore.getThreads(props.cardId));
const shownThreads = computed(() => isAllShown.value ? threads.value : threads.value.slice(0, THREADS_LIMIT));
const amount = computed(() => commentsStore.getAmount(props.cardId));
const likeKey = computed(() => `like:${props.cardId}`);
const isLiked = computed(() => demoStore.isLiked(likeKey.value));

watch(() => props.text, value => editText.value = value);

const goToComments = () => {
    if(window.innerWidth < 850) {
        router.push({ name: 'comments', query: { card: props.cardId, title: props.name } });
        return;
    }
    input.value?.focus();
};

const edit = () => {
    isEditMode.value = !isEditMode.value;
    editText.value = props.text;
};

const offEditMode = () => {
    isEditMode.value = false;
}

const save = (): void => {
    if (!editText.value.trim()) {
        baseStore.notify('Post', 'The post cannot be empty.', true);
        return;
    }
    emit('save', editText.value.trim());
    offEditMode();
};

const reply = (comment: CommentType): void => {
    replyTo.value = comment;
    input.value?.focus();
};

// ADD A COMMENT OR AN ANSWER TO THE CHOSEN THREAD
const submit = (text: string): void => {
    const thread = replyTo.value ? threads.value.find(item => item.comments.some(comment => comment.id === replyTo.value?.id)) : null;
    const result = commentsStore.addComment(props.cardId, text, thread?.id ?? null, replyTo.value?.name ?? null);

    if (!result.ok) {
        baseStore.notify('Comment', result.message, true);
        return;
    }
    replyTo.value = null;
    isAllShown.value = true;
    input.value?.clear();
};

const removeComment = (comment: CommentType): void => {
    baseStore.notifyResult('Comment', commentsStore.removeComment(props.cardId, comment.id));
};
</script>

<template>
    <article class="game-comment">
        <div class="game-comment__header">
            <div class="game-comment__user">
                <img class="game-comment__img" :src="props.img" alt=""/>
                <div class="game-comment__user-info">
                    <h3 class="game-comment__name">{{ props.name }}</h3>
                    <span class="game-comment__last-usage">{{ props.subtitle }}</span>
                </div>
            </div>
            <TripleDots v-if="isPost" @edit="edit" @remove="emit('remove')"/>
        </div>
        <p v-if="!isEditMode" class="game-comment__text">
            {{ props.text }}
        </p>
        <div :class="isEditMode ? 'column-reverse' : ''">
            <div class="game-comment__bottom">
                <div class="game-comment__acted">
                    <div class="game-comment__buttons">
                        <button
                            type="button"
                            class="game-comment__button"
                            :aria-pressed="isLiked"
                            :aria-label="isLiked ? 'Remove like' : 'Like'"
                            @click="demoStore.toggleLike(likeKey)"
                        >
                            <HeartIcon class="game-comment__response-img" :filled="isLiked" />
                        </button>
                        <button type="button" class="game-comment__button game-comment__button--comment" aria-label="Comments" @click="goToComments()">
                            <img class="game-comment__response-img game-comment__response-img--comment" src="@/assets/svg/comment.svg" alt=""/>
                            <span class="game-comment__responses-amount">{{ amount }}</span>
                        </button>
                        <button type="button" class="game-comment__button" aria-label="Reply" @click="replyTo = null; goToComments()">
                            <img class="game-comment__response-img" src="@/assets/svg/reply.svg" alt=""/>
                        </button>
                    </div>
                    <div v-if="props.views" class="game-comment__views mobile">
                        <img class="game-comment__views-img" src="@/assets/svg/eye.svg" alt=""/>
                        <span class="game-comment__views-count">{{ props.views }}</span>
                    </div>
                </div>
                <div v-if="isEditMode" class="game-comment__actions">
                    <button type="button" class="game-comment__cancel" @click="offEditMode">Cancel</button>
                    <button type="button" class="game-comment__save btn-purple" @click="save">Save</button>
                </div>
            </div>
            <div v-if="!isEditMode"  class="game-comment__line desktop"></div>
            <template v-if="!isEditMode">
                <div class="game-comment__comments desktop" v-for="thread in shownThreads" :key="thread.id">
                    <Comment 
                        class="game-comment__comment"
                        v-for="item in thread.comments" 
                        :key="item.id"
                        :comment="item" 
                        @reply="reply"
                        @remove="removeComment"
                    />
                </div>
            </template>
            <button
                v-if="!isEditMode && !isAllShown && threads.length > THREADS_LIMIT"
                type="button"
                class="game-comment__following desktop"
                @click="isAllShown = true"
            >Show the following comments</button>
            <CommentInput 
                ref="input"
                :isEdit="isEditMode"
                class="game-comment__input"
                :class="[isEditMode ? 'game-comment__input-edit' : '', !isEditMode ? 'desktop' : '']"
                :text="props.text"
                :placeholder="isEditMode ? 'Edit your post' : replyTo ? `Reply to ${replyTo.name}` : 'Write a comment'"
                @update:text="value => editText = value"
                @submit="submit"
            />
        </div>
    </article>
</template>

<style lang="scss" scoped> 
.game-comment {
    background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.08) 0.3%, rgba(240, 237, 247, 0.06) 94.13%);
    border: 1px solid rgba(241, 241, 241, 0.25);
    padding: 3.52rem;

    border-radius: 24px;
    backdrop-filter: blur(75px);
    @media (min-width: 850px) {
        padding: 3.76rem 3.42rem 4.71rem;
        background: linear-gradient(90.33deg, rgba(0, 0, 0, 0.094) 0.24%, rgba(0, 0, 0, 0.049) 94.13%);
        cursor: auto;
    }
    &__header {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
    }
    &__user {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
        cursor: pointer;
    }
    &__img {
        width: 4.93rem;
        height: 4.93rem;
        border-radius: 100%;
        @media (min-width: 850px) {
            width: 4.28rem;
            height: 4.28rem;
        }
    }
    &__user-info {
        display: flex;
        flex-flow: column;
        gap: 0.28rem;
    }
    &__name {
        font-weight: 600;
        font-size: 2.25rem;
        line-height: 112%;
        @media (min-width: 850px) {
            font-size: 1.71rem;
        }
    }
    &__last-usage {
        font-weight: 400;
        font-size: 1.7rem;
        line-height: 112%;
        @media (min-width: 850px) {
            font-size: 1.2rem;
        }
    }
    &__text {
        margin-top: 2.81rem;
        font-weight: 400;
        font-size: 16px;
        line-height: 140%;
        color: var(--color-white);
        opacity: 0.8;
        @media (min-width: 850px) {
            margin-top: 2.57rem;
        }
    }
    &__bottom {
        margin-top: 2.81rem;
        display: flex;
        flex-flow: row;
        justify-content: space-between;
        gap: 2.57rem;

        @media (max-width: 850px) {
            flex-flow: row wrap;
        }
    }
    &__acted {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
        width: 100%;
        @media (max-width: 850px) {
            gap: 2.81rem;
        }
    }
    &__actions {
        display: flex;
        flex-flow: row;
        gap: 2.57rem;
    }
    &__cancel {
        font-weight: 400;
        font-size: 1.37rem;
        line-height: 140%;
    }
    &__cancel:hover {
        color: color.adjust(white, $lightness: -25%)
    }
    &__save {
        padding: 0.7rem 5.65rem;
    }
    &__buttons {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
    }
    &__button {
        padding: 0.7rem 2.81rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 10px;

        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 0.7rem;

        &:hover {
            background-color: rgba(255, 255, 255, 0.1);
        }
    }
    &__button--comment {
        padding: 0.7rem 1.7rem;
    }
    &__response-img--comment {
        width: 16.67px;
        height: 16.25px;
    }
    &__views {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 0.7rem;
    }
    &__views-img {
        width: 20px;
        height: 20px;
        opacity: 0.7;
    }
    &__views-count {
        font-weight: 400;
        font-size: 2rem;
        line-height: 112%;
        letter-spacing: 0.025em;
    }
    &__line {
        margin-top: 2.6rem;
        width: 100%;
        border-top: 1px solid rgba(242, 242, 242, 0.25);
    }
    &__comments {
        margin-top: 2.14rem;
        
    }
    &__comment {
        margin-top: 1.54rem;
    }
    &__following {
        display: block;
        margin-top: 1.71rem;
        color: var(--color-purple-dark);

        font-weight: 600;
        font-size: 1.54rem;
        line-height: 112%;
        letter-spacing: 0.025em;
        cursor: pointer;

        &:hover {
            color: color.adjust(#9037D6, $lightness: 6%);
        }
    }
    &__input {
        margin-top: 2.61rem;
    }
    &__input-edit {
        height: 13rem;
    }
}
.column-reverse {
    display: flex;
    flex-flow: column-reverse;       
}
</style>