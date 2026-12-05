<script setup lang="ts">
import type { PropType } from 'vue';
import type { Comment } from '@/stores/comments';

const props = defineProps({
    comment: {
        type: Object as PropType<Comment>,
        required: true
    },
});

const emit = defineEmits<{
    (e: 'reply', comment: Comment): void,
    (e: 'remove', comment: Comment): void,
}>();
</script>

<template>
    <div class="comment">
        <img 
            class="comment__img" 
            :class="props.comment.replied ? 'comment__img--reply' : ''"
            :src="props.comment.img" 
            alt=""
        />
        <div class="comment__right">
            <div class="comment__names">
                <h4 class="comment__name">{{props.comment.name}}</h4>
                <span class="comment__name-replied">{{props.comment.replied}}</span>
            </div>
            <div class="comment__comment">
                <p class="comment__text"><span class="comment__replied" v-if="props.comment.replied">{{props.comment.replied}}</span>{{props.comment.comment}}</p>
            </div>
            <div class="comment__bottom">
                <span class="comment__time">{{props.comment.time}}</span>
                <button type="button" class="comment__reply" @click="emit('reply', props.comment)">Reply</button>
                <button v-if="props.comment.own" type="button" class="comment__reply" @click="emit('remove', props.comment)">Delete</button>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.comment {
    display: flex;
    flex-flow: row;
    gap: 1.41rem;
    &__img {
        width: 4.93rem;
        height: 4.93rem;
        border-radius: 100%;
        @media (min-width: 850px) {
            width: 3.42rem;
            height: 3.42rem;
        }
    }
    &__img--reply {
        width: 3.52rem;
        height: 3.52rem;
    }
    &__right {
        display: flex;
        flex-flow: column;
        gap: 0.7rem;
    }
    &__names {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
        align-items: baseline;
    }
    &__name {
        font-weight: 600;
        font-size: 2.81rem;
        line-height: 112%;
        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__name-replied {
        font-weight: 600;
        font-size: 2rem;
        line-height: 112%;
        cursor: pointer;
        opacity: 0.5;

        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
        
    }
    // &__name-replied:hover {
    //     filter: brightness(75%);
    // }
    &__comment {

    }
    &__replied {
        font-weight: 400;
        font-size: 2.25rem;
        line-height: 111%;
        color: var(--color-purple-dark);
        margin-right: 0.7rem;
        cursor: pointer;
        // &:hover {
        //     color: var(--color-purple-light);
        // }
        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__text {
        font-weight: 400;
        font-size: 2.81rem;
        line-height: 140%;

        @media (min-width: 850px) {
            font-size: 1.37rem;
            align-items: center;
        }
    }
    &__bottom {
        display: flex;
        flex-flow: row;
        gap: 2.11rem;
    }
    &__time {
        font-weight: 400;
        font-size: 1.83rem;
        line-height: 140%;
        opacity: 0.5;
        @media (min-width: 850px) {
            font-size: 1.37rem;
        }
    }
    &__reply {
        font-weight: 600;
        font-size: 2.25rem;
        line-height: 140%;
        color: var(--color-purple-dark);
        cursor: pointer;
        &:hover {
            color: var(--color-purple-light);
        }
        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__all-answer {
        cursor: pointer;
        margin-top: 2.11rem;
        display: flex;
        flex-flow: row;
        gap: 0.7rem;
        align-items: center;
        @media (min-width: 850px) {
            margin-top: 1.28rem;
        }
    }
    &__all-answer-line {
        width: 3.52rem;
        opacity: 0.6;
        border-top: 1px solid var(--color-purple-dark);
    }
    &__all-answer-text {
        font-weight: 400;
        font-size: 2.25rem;
        line-height: 140%;
        color: var(--color-purple-dark);

        &:hover {
            color: var(--color-purple-light);
        }
        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
}
</style>