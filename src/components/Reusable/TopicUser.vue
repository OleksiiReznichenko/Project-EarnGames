<script setup lang="ts">
import { computed } from 'vue';
import { useDemoStore } from '@/stores/demo';

const props = defineProps({
    image: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    comment: {
        type: String,
        required: true,
    }
})

const demoStore = useDemoStore();
const key = computed(() => `follow:${props.name}`);
</script>

<template>
    <div class="topic-user">
        <img class="topic-user__img" :src="props.image" alt=""/>
        <div class="topic-user__content">
            <h3 class="topic-user__name">{{props.name}}</h3>
            <p class="topic-user__comment">{{props.comment}}</p>
            <button type="button" class="topic-user__subscribe" :aria-pressed="demoStore.isLiked(key)" @click="demoStore.toggleLike(key)">{{ demoStore.isLiked(key) ? 'Subscribed' : 'Subscribe' }}</button>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.topic-user {
    display: flex;
    flex-flow: row;
    gap: 1.28rem;
    &__img {
        width: 4.28rem;
        height: 4.28rem;
        border-radius: 100%;
    }
    &__content {
        display: flex;
        flex-flow: column;
        gap: 0.6rem;
        align-items: baseline;
    }
    &__name {
        font-weight: 400;
        font-size: 1.71rem;
        line-height: 112%;

        letter-spacing: 0.025em;
    }
    &__comment {
        font-weight: 400;
        font-size: 1.37rem;
        line-height: 112%;

        letter-spacing: 0.025em;

        white-space: nowrap;
    }
    &__subscribe {
        font-weight: 500;
        font-size: 1.71rem;
        line-height: 112%;

        letter-spacing: 0.025em;

        color: var(--color-purple-dark);
        border: none;

        &:hover {
            color: var(--color-purple-light);
        }
    }
}
</style>