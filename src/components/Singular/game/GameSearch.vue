<script setup lang="ts">
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '@/stores/game';
import InputWithImg from '@/components/Reusable/game/InputWithImg.vue';
import searchIcon from '@/assets/svg/game/search.svg';
import { useDialog } from '@/composables/useDialog';

const emit = defineEmits(['close']);

const gameStore = useGameStore();
const { search, games } = storeToRefs(gameStore);

const results = computed(() => games.value.slice(0, 5));
// PHONE OVERLAY: FOCUS INSIDE, ESCAPE CLOSES, THE PAGE BEHIND DOES NOT SCROLL
const root = ref<HTMLElement | null>(null);
useDialog(ref(true), root, () => emit('close'), { lockScroll: true, closeOnMedia: '(min-width: 850px)', initialFocus: 'input' });
</script>

<template>
    <div ref="root" class="game-search" role="dialog" aria-modal="true" aria-label="Search games">
        <div class="inner-container">
            <div class="game-search__header">
                <button type="button" class="game-search__close" aria-label="Close" @click="emit('close')">
                    <img src="@/assets/svg/closeWhite.svg" alt=""/>
                </button>
                <InputWithImg :image="searchIcon" name="Search" v-model="search" class="game-search__input"/>
            </div>
            <div class="game-search__results">
                <router-link
                    v-for="item in results"
                    :key="item.id"
                    :to="{ name: 'gameAbout', params: { id: item.id } }"
                    class="game-search__result"
                    @click="emit('close')"
                >
                    <img src="@/assets/svg/game/search.svg" alt=""/>
                    <span class="game-search__text">{{ item.title }}</span>
                </router-link>
                <p v-if="!results.length" class="game-search__text">No games found</p>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.game-search {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(0deg, #110B27, #110B27), #0B0C0D;
    z-index: 400;
    // padding: 0 3.38rem;

    ::v-deep(.input-with-img) {
        padding: 0;
        padding-left: 2rem;
    }

    ::v-deep(.input-with-img .input-with-img__input) {
        padding: 1.408rem 2.112rem;
        padding-left: 0;
    }

    .inner-container {
        @include width-restriction;
    }

    &__header {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 1.41rem;
        margin-top: 11.7rem;
    }
    &__input {
        width: 100%;
        border-radius: .5rem;
    }
    &__close {
        cursor: pointer;
    }
    &__results {
        margin-top: 1.41rem;
        display: flex;
        flex-flow: column;
    }
    &__result {
        display: flex;
        flex-flow: row;
        gap: 2.11rem;
        border-bottom: 1px solid #85888A;
        padding: 2.11rem 0;
        
    }
    &__text {
        font-weight: 500;
        font-size: 2.25rem;
        line-height: 2.67rem;
    }
}
</style>