<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import CommentCard from '@/components/Reusable/CommentCard.vue';
import PostWriter from '@/components/Singular/profile/PostWriter.vue';
import PostCreate from '@/components/Singular/profile/PostCreate.vue';
import { useProfileStore } from '@/stores/profile';
import { useUserStore } from '@/stores/user';
import { useBaseStore } from '@/stores/index';
import { bloggers } from '@/data/posts';

const profileStore = useProfileStore();
const baseStore = useBaseStore();
const { posts } = storeToRefs(profileStore);
const { user } = storeToRefs(useUserStore());

const togglePostCreate = ref(false);

const togglePostCreateF = (action: boolean) => {
    togglePostCreate.value = action;
}

const save = (id: string, text: string): void => {
    baseStore.notifyResult('Post', profileStore.updatePost(id, text));
};

const remove = (id: string): void => {
    baseStore.notifyResult('Post', profileStore.removePost(id));
};
</script>

<template>
    <div class="page page-blog-news">
        <div class="page-blog-news__header">
            <h2 class="page-blog-news__title">Posts</h2>
            <div class="page-blog-news__line mobile"></div>
        </div>
        <div class="page-blog-news__content">
            <div class="page-blog-news__posts">
                <PostWriter @open="togglePostCreateF(true)" />
                <CommentCard
                    v-for="post in posts"
                    :key="post.id"
                    :is-post="true"
                    :card-id="`post:${post.id}`"
                    :name="user.username"
                    :img="user.avatar"
                    :text="post.text"
                    :subtitle="post.date"
                    @save="text => save(post.id, text)"
                    @remove="remove(post.id)"
                />
                <p v-if="!posts.length">No posts yet. Share the first one.</p>
            </div>
            <div class="page-blog-news__blogers desktop">
                <h2 class="page-blog-news__blogers-title">Related bloggers</h2>
                <div class="page-blog-news__bloger" v-for="item in bloggers" :key="item.name">
                    <img class="page-blog-news__bloger-img" src="@/assets/img/game/GameCommentUser.png" alt="" />
                    <h3 class="page-blog-news__bloger-name">{{ item.name }}</h3>
                </div>
            </div>
        </div>
        <Transition>
            <PostCreate class="mobile" v-if="togglePostCreate" @close="togglePostCreateF(false)"/>
        </Transition>
    </div>
</template>

<style lang="scss" scoped>
.page-blog-news {
    padding: 0 0 7rem;

    @media (min-width: 850px) {
        padding: 0 0 17.4rem 0;
    }
    &__header {
        padding: 0 3.52rem;
        @media (min-width: 850px) {
            padding: 0;
        }
    }
    &__title {
        font-weight: 400;
        font-size: 2.53rem;
        line-height: 2.95rem;
        @media (min-width: 850px) {
            font-size: 3.42rem;
        }
    }
    &__line {
        margin-top: 1.41rem;
        width: 100%;
        border-top: 1px solid rgba(242, 242, 242, 0.2);
    }
    &__content {
        margin-top: 2.11rem;

        @media (min-width: 850px) {
            display: flex;
            flex-flow: row;
            gap: 10.3rem;
        }
    }
    &__posts {
        display: flex;
        flex-flow: column;
        gap: 2.11rem;
        @media (min-width: 850px) {
            gap: 2.57rem;
        }

    }
    &__blogers {
        display: flex;
        flex-flow: column;
        gap: 2.57rem;
    }
    &__blogers-title {
        font-weight: 700;
        font-size: 3.42rem;
        line-height: 4.45rem;
        white-space: nowrap;
    }
    &__bloger {
        display: flex;
        flex-flow: row;
        gap: 1.71rem;
        align-items: center;
        cursor: pointer;
    }
    &__bloger-img {
        width: 6.51rem;
        height: 6.51rem;
        border-radius: 100%;
    }
    &__bloger-name {
        font-weight: 600;
        font-size: 2.05rem;
        line-height: 112%;
        letter-spacing: 0.025em;
        white-space: nowrap;
    }
    &__bg {
        position: fixed;
        bottom: 0;
        right: 0;
        mix-blend-mode: hard-light;
        z-index: 0;
    }
}
</style>