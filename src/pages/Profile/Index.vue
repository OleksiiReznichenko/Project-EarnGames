<script setup lang="ts">
import NavigationButton from "@/components/Reusable/NavigationButton.vue"
import { useProfileStore } from "@/stores/profile"; 
import { useUserStore } from "@/stores/user";
import { storeToRefs } from "pinia";
import { onMounted, onUnmounted, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const profileStore = useProfileStore();
const { navigation } = storeToRefs(profileStore);
const { user } = storeToRefs(useUserStore());

// USED BY THE STYLES TO SCALE THE NAME
const screnWidth = ref(0);

const setCurrentWidth = () => {
    screnWidth.value = window.screen.width;
}

onMounted(() => {
    setCurrentWidth();
    window.addEventListener('resize', setCurrentWidth);
});

onUnmounted(() => {
    window.removeEventListener('resize', setCurrentWidth);
});
</script>

<template>
    <div class="page page-profile">
        <div class="page-profile__main">
            <img class="page-profile__img mobile" src="@/assets/img/profile/profileMainMobile.png" alt="" />
            <div class="page-profile__img desktop">
                <img class="page-profile__objects"  src="@/assets/img/profile/profileMainDesktop.png" alt="" />
                <img class="page-profile__bg" src="@/assets/img/profile/profileMainBg.png" alt="" />
            </div>
            <div class="page-profile__content">
                <div class="inner-container">
                    <div class="page-profile__info">
                        <div class="page-profile__add-info">
                            <img class="page-profile__checkmark" src="@/assets/svg/profile/checkmark.svg" alt="" />
                            <span class="page-profile__title">{{ user.status }}</span>
                        </div>
                        <h1 class="page-profile__name">{{ user.username }}</h1>
                        <p class="page-profile__description">{{ user.bio }}</p>
                    </div>
                    <nav class="page-profile__navigation" aria-label="Profile sections">
                        <RouterLink 
                            :to="{name: nav.to }" 
                            v-for="nav in navigation"
                            :key="nav.to"
                            >
                            <NavigationButton :name="nav.name" :active="route.name === nav.to" />
                        </RouterLink>
                        <RouterLink to="/profile/settings">
                            <NavigationButton name="Settings" :active="false" />
                        </RouterLink>
                    </nav>
                </div>
            </div>
        </div>
        <div class="page-profile__page">
            <div class="page-profile__page-bg desktop">
            </div>
            <div class="inner-container">
                <RouterView></RouterView>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.page-profile {
    background-color: #000000;

    @media (min-width: 850px) {
        padding-top: 5.15rem;
        min-height: 100vh
    }
    &__main {
        position: relative;
        @media (min-width: 850px) {
            width: 100%;
            aspect-ratio: 1920/650;
        }
    }
    &__img {
        width: 100%;
        @media (min-width: 850px) {
            position: absolute;
            background-color: #0B0405;
        }
    }
    &__objects {
        position: absolute;
        width: 100%;
        z-index: 20;
    }
    &__bg {
        position: absolute;
        top: 0;
        right: 0;
        mix-blend-mode: hard-light;
        z-index: 10;
        width: 70%;
    }
    &__content {
        display: flex;
        flex-flow: column;
        @media (min-width: 850px) {
            padding: 0;
            position: relative;
            min-height: 100%;
        }


        .inner-container {
            @include width-restriction;
            padding: 0 6.5rem;
            margin-top: auto;
        @media (max-width: 850px) {
            padding: 3.52rem 0 0 0;
        }
    }
    }
    &__info {
        display: flex;
        flex-flow: column;

        @media (min-width: 850px) {
            position: relative;
            z-index: 200;
        }
    }
    &__add-info {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 0.98rem;
        
        @media (min-width: 850px) {
            gap: 1.28rem;
        }
    }
    &__checkmark {
        width: 2rem;
        height: 1.41rem;
        
        @media (min-width: 850px) {
            width: 1.45rem;
            height: 1.03rem;
        }
    }
    &__title {
        font-family: 'Qanelas';
        font-style: normal;
        font-weight: 400;
        font-size: 2.25rem;
        line-height: 140%;

        @media (min-width: 850px) {
            font-size: 2.05rem;
        }
    }
    &__name {
        margin-top: 1.41rem;

        font-family: 'DELIRIUM';
        font-style: normal;
        font-weight: 400;
        font-size: 14.1rem;
        line-height: 14.1rem;

        @media (min-width: 850px) {
            margin-top: -0.5rem;

            font-size: calc( 1px * 283 * v-bind('screnWidth')/1920);
            line-height: calc( 1px * 283 * v-bind('screnWidth')/1920);
        }
    }
    &__description {
        margin-top: -1.41rem;
        font-family: 'Qanelas';
        font-style: normal;
        font-weight: 400;
        font-size: 2.11rem;
        line-height: 140%;

        opacity: 0.8;

        width: 44rem;
        @media (min-width: 850px) {
            margin-top: -2rem;
            font-size: 1.54rem;
            width: calc( 1px * 535 * v-bind('screnWidth')/1920);
        }
        
    }
    &__navigation {
        margin-top: 6.76rem;

        display: flex;
        flex-flow: row;
        justify-content: space-between;

        @media (min-width: 450px) {
            justify-content: unset;
            gap: 5.48rem;
        }
        @media (min-width: 850px) {
            margin-top: 8rem;



            position: relative;
            z-index: 30;
        }
        @media (min-width: 1100px) {
            margin-top: calc( 1px * 142 * v-bind('screnWidth')/1920);
        }
    }
    &__page {
        margin-top: 3rem !important;
        min-height: 100vh;
        @media (min-width: 850px) {
            margin-top: 5.1rem;
            padding-top: 5.15rem;
            min-height: 100vh;
        }
        .inner-container {
        @include width-restriction;
            padding: 0 6.5rem;
            position: relative;
            z-index: 100;
            @media (max-width: 850px) {
                padding: 3.52rem 0 0 0;
            }
        }
    }
    &__page-bg {
        position: fixed;
        top: 0;
        min-width: 100%;
        min-height: 100%;
        background: url('@/assets/img/profile/bg.png');
        background-position: top 200px right;
        background-attachment: fixed;
        background-size: contain;
        background-repeat: no-repeat;
        mix-blend-mode: hard-light;
        z-index: 10;
    }
}
</style>