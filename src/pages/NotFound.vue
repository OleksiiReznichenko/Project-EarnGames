<script setup lang="ts">
import AppFooter from '@/components/Singular/App/Footer.vue';
</script>

<template>
    <div class="page page-not-found">
        <div class="inner-container">
            <h1 class="title title-primary">
                <span class="white">404 </span>
                <span class="yellow">Lost level</span>
            </h1>
            <p class="description">This page does not exist. It may have moved, or the link is incomplete.</p>
            <div class="buttons">
                <router-link to="/" class="btn btn-yellow">Back home</router-link>
                <router-link to="/gameList" class="btn btn-white">Browse games</router-link>
            </div>
        </div>
        <AppFooter />
    </div>
</template>

<style lang="scss" scoped>
.page-not-found {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 100vh;
    padding-top: 16rem;

    .inner-container {
        @include width-restriction;
        padding: 0 8rem 10rem;

        @media only screen and (max-width: 850px) {
            padding: 0 0 8rem;
        }
    }

    .title {
        font-size: 9rem;
        line-height: .9;
        margin-bottom: 3rem;

        @media only screen and (max-width: 850px) {
            font-size: 6rem;
        }
    }

    .description {
        max-width: 50rem;
        font-size: 2rem;
        color: var(--color-white);
        margin-bottom: 4rem;
    }

    .buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 2rem;
    }
}
</style>
