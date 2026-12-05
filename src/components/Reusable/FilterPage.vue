<script setup lang="ts">
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useSlideFunctionsStore } from '@/stores/slideFunctions';
import { useNFTStore } from '@/stores/nft';
import { useBaseStore } from '@/stores/index';
import { marketNFTs } from '@/data/nfts';
import ButtonSecondary from '@/components/Reusable/NFT/ButtonSecondary.vue';
import { useDialog } from '@/composables/useDialog';

const emit = defineEmits(['close']);
const slideFunctionsStore = useSlideFunctionsStore();

const nftStore = useNFTStore();
const { filters, minPrice: storeMinPrice, maxPrice: storeMaxPrice } = storeToRefs(nftStore);
const baseStore = useBaseStore();

// FILTER GROUPS WITH SIMPLE OPTIONS
const parameterGroups: { key: 'status' | 'type' | 'chain', title: string }[] = [
    { key: 'status', title: 'Status' },
    { key: 'type', title: 'Type' },
    { key: 'chain', title: 'Chains' },
];

// PRICE RANGE IS APPLIED ONLY WITH THE BUTTON
const minPrice = ref(storeMinPrice.value);
const maxPrice = ref(storeMaxPrice.value);

const applyPrice = (): void => {
    const result = nftStore.setPriceRange(minPrice.value.trim(), maxPrice.value.trim());
    if (!result.ok) baseStore.notify('Price', result.message, true);
};

// COLLECTIONS WITH THE AMOUNT OF ITEMS
const collectionSearch = ref('');
const collections = computed(() => nftStore.options.collection
    .filter(name => name.toLowerCase().includes(collectionSearch.value.trim().toLowerCase()))
    .map(name => {
        const items = marketNFTs.filter(item => item.collection === name);
        return { name, amount: items.length, img: items[0]?.img ?? '' };
    }));

const clearAll = (): void => {
    nftStore.resetFilters();
    minPrice.value = '';
    maxPrice.value = '';
};

const done = (): void => {
    applyPrice();
    emit('close');
};

// TOGGLE EVENT
const toggleEvent = (event: Event): void => {
    const target = event.target as HTMLElement;
    const parent = target?.closest('.toggle-container');
    const titleContainer = target?.closest('.title-container');
    const descriptionContainer = parent?.querySelector('.description-container') as HTMLElement;

    if (titleContainer && parent && descriptionContainer && !parent.classList.contains('animating')) {
        slideFunctionsStore.slideToggle(descriptionContainer, 500);
        titleContainer.setAttribute('aria-expanded', String(titleContainer.getAttribute('aria-expanded') !== 'true'));
        parent.querySelector('.arrow')?.classList.toggle('arrow-active');
        parent.classList.add('animating');
        setTimeout(() => parent.classList.remove('animating'), 500);
    }
};
// PHONE OVERLAY: FOCUS INSIDE, ESCAPE CLOSES, THE PAGE BEHIND DOES NOT SCROLL
const root = ref<HTMLElement | null>(null);
useDialog(ref(true), root, () => emit('close'), { lockScroll: true, closeOnMedia: '(min-width: 850px)' });
</script>

<template>
    <div ref="root" class="filter-page mobile" role="dialog" aria-modal="true" aria-label="Filters">
        <div class="inner-container" @click="toggleEvent">
            <div class="filter-page__header">
                <span></span>
                <span class="filter-page__title">Filters</span>
                <button type="button" class="filter-page__close" aria-label="Close" @click="emit('close')">
                    <img src="@/assets/svg/closeWhite.svg" alt=""/>
                </button>
            </div>
            <div class="filter-page__list">
                <div v-for="group in parameterGroups.slice(0, 1)" :key="group.key" class="toggle-container">
                    <div class="title-container" role="button" tabindex="0" aria-expanded="false" @keydown.enter.prevent="($event.currentTarget as HTMLElement).click()" @keydown.space.prevent="($event.currentTarget as HTMLElement).click()">
                        <h3 class="title">{{ group.title }}</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-container">
                        <ul class="list">
                            <li v-for="option in nftStore.options[group.key]" :key="option" class="item">
                                <button type="button" class="parameter" :class="{ selected: filters[group.key].includes(option) }" :aria-pressed="filters[group.key].includes(option)" @click="nftStore.toggleFilter(group.key, option)">
                                    <span>{{ option }}</span>
                                    <div class="circle-container"></div>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="toggle-container price-toggle-container">
                    <div class="title-container" role="button" tabindex="0" aria-expanded="false" @keydown.enter.prevent="($event.currentTarget as HTMLElement).click()" @keydown.space.prevent="($event.currentTarget as HTMLElement).click()">
                        <h3 class="title">Price</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-container">
                        <form class="price-form" @submit.prevent="applyPrice">
                            <div class="top">
                                <div class="price-dropdown-container">
                                    <div class="input-group">
                                        <input type="text" value="USD" aria-label="Currency" readonly>
                                    </div>
                                </div>
                                <div class="input-group">
                                    <input type="text" inputmode="decimal" placeholder="MIN" aria-label="Minimal price" v-model="minPrice">
                                </div>
                                <span class="to">to</span>
                                <div class="input-group">
                                    <input type="text" inputmode="decimal" placeholder="MAX" aria-label="Maximal price" v-model="maxPrice">
                                </div>
                            </div>
                            <button type="submit" class="btn-purple">Apply</button>
                        </form>
                    </div>
                </div>
                <div v-for="group in parameterGroups.slice(1, 2)" :key="group.key" class="toggle-container">
                    <div class="title-container" role="button" tabindex="0" aria-expanded="false" @keydown.enter.prevent="($event.currentTarget as HTMLElement).click()" @keydown.space.prevent="($event.currentTarget as HTMLElement).click()">
                        <h3 class="title">{{ group.title }}</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-container">
                        <ul class="list">
                            <li v-for="option in nftStore.options[group.key]" :key="option" class="item">
                                <button type="button" class="parameter" :class="{ selected: filters[group.key].includes(option) }" :aria-pressed="filters[group.key].includes(option)" @click="nftStore.toggleFilter(group.key, option)">
                                    <span>{{ option }}</span>
                                    <div class="circle-container"></div>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="toggle-container">
                    <div class="title-container" role="button" tabindex="0" aria-expanded="false" @keydown.enter.prevent="($event.currentTarget as HTMLElement).click()" @keydown.space.prevent="($event.currentTarget as HTMLElement).click()">
                        <h3 class="title">Collections</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-container">
                        <div class="input-group">
                            <input type="text" class="search-input" placeholder="Filter" aria-label="Filter collections" v-model="collectionSearch">
                            <img src="@/assets/svg/Reusable/search.svg" alt="" class="search-icon">
                        </div>
                        <ul class="filter-options">
                            <li v-for="item in collections" :key="item.name">
                                <button type="button" class="item" :class="{ selected: filters.collection.includes(item.name) }" :aria-pressed="filters.collection.includes(item.name)" @click="nftStore.toggleFilter('collection', item.name)">
                                    <div class="left">
                                        <img :src="item.img" alt="" class="image">
                                        <span class="name">{{ item.name }}</span>
                                    </div>
                                    <div class="right">
                                        <span class="amount">{{ item.amount }}</span>
                                        <div class="circle-container"></div>
                                    </div>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                <div v-for="group in parameterGroups.slice(2)" :key="group.key" class="toggle-container">
                    <div class="title-container" role="button" tabindex="0" aria-expanded="false" @keydown.enter.prevent="($event.currentTarget as HTMLElement).click()" @keydown.space.prevent="($event.currentTarget as HTMLElement).click()">
                        <h3 class="title">{{ group.title }}</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-container">
                        <ul class="list">
                            <li v-for="option in nftStore.options[group.key]" :key="option" class="item">
                                <button type="button" class="parameter" :class="{ selected: filters[group.key].includes(option) }" :aria-pressed="filters[group.key].includes(option)" @click="nftStore.toggleFilter(group.key, option)">
                                    <span>{{ option }}</span>
                                    <div class="circle-container"></div>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div class="filter-page__actions">
                <ButtonSecondary @click="clearAll">Clear All</ButtonSecondary>
                <ButtonSecondary @click="done">Done</ButtonSecondary>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.filter-page {
    .parameter.selected .circle-container,
    .filter-options .item.selected .circle-container {
        background-color: var(--color-white);
    }

    .filter-options .item {
        width: 100%;
    }

    position: fixed;
    z-index: 1000;
    top: 0;
    left: 0;
    background: url('@/assets/img/nft/bgMobile.png');
    background-size: cover;
    background-position: center;
    width: 100%;
    height: 100%;
    // padding: 13rem 3.38rem 5.63rem;
    
    display: flex;
    flex-flow: column;

    .inner-container {
        @include width-restriction;
        padding: 0 0 10rem;
        min-height: 100%;
        position: relative;

        @media only screen and (max-height: 500px) {
            padding: 0 0 30rem;
        }
    }

    .price-toggle-container {
        position: relative;
        z-index: 100;
    }

    .toggle-container {
        padding: .5rem 0 1.15rem;
        
        .title-container {
            padding: .5rem 0;
            

            .title {
                font-weight: 500;
                font-size: 19px !important;
                transition: all .3s;
            }

            &:hover .title {
                opacity: .75;
            }

            .arrow {
                width: 1rem;

                @media only screen and (max-width: 850px) {
                    width: 1.5rem;
                }
            }
        }

        .description-container {
            font-weight: 500;
            border-radius: 1rem;
            padding: 2.25rem 2.35rem;

            .list {

                .item {

                    &:not(:last-of-type) {
                        margin-bottom: 1.7rem;
                    }

                    .parameter {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        width: 100%;
                        font-size: 15px !important;

                        span {
                            transition: all .3s;
                        }

                        .circle-container {
                            border-radius: 40rem;
                            width: 2.25rem;
                            height: 2.25rem;
                            border: 2px solid var(--color-white);
                            transition: all .2s;
                        }
                    }
                }
            }

            .input-group {
                position: relative;
                width: 100%;
                margin-bottom: 1.5rem;

                input {
                    width: 100%;
                    padding: 1rem 1rem 1rem 5rem;
                    background-image: linear-gradient(90.33deg, rgba(255, 255, 255, 0.12) 0.24%, rgba(240, 237, 247, 0.07) 94.13%);
                    backdrop-filter: blur(30px);
                    border: 1px solid rgba(255, 255, 255, .2);
                    border-radius: 1.1rem;

                    &::placeholder {
                        font-weight: 600;
                        font-family: Qanelas;
                        color: var(--color-white);
                    }
                }

                .search-icon {
                    position: absolute;
                    top: 50%;
                    left: 1.8rem;
                    transform: translateY(-50%);
                    width: 1.8rem;
                }
            }

            .price-form {
                
                .top {
                    // display: flex;
                    display: grid;
                    grid-template-columns: 1.3fr 1fr min-content 1fr;
                    align-items: center;
                    gap: 1.25rem;
                    margin-bottom: 1.25rem;
                }

                .input-group {
                    // width: 8rem;
                    margin-bottom: 0;

                    input {
                        padding: 1rem 1.25rem;

                        &::placeholder {
                            opacity: .7;
                            text-align: center;
                        }
                    }
                }

                .price-dropdown-container {
                    position: relative;

                    .input-group {
                        cursor: pointer;
                        width: 100%;

                        input {
                            font-weight: 600;
                            cursor: pointer;
                        }

                        .arrow {
                            position: absolute;
                            top: 50%;
                            right: 1.2rem;
                            transform: translateY(-50%);
                            width: 1.15rem;
                        }

                        .arrow-active {
                            transform: translateY(-50%) rotate(-180deg) !important;
                        }
                    }

                    .price-currency-dropdown {
                        position: absolute;
                        top: 110%;
                        left: 0;
                        z-index: 1000;
                        width: 100%;
                        background-color: black;
                        border-radius: 1.1rem;
                        border: 1px solid rgba(255, 255, 255, .2);
                        background-color: var(--color-purple-light);
                        padding: 1rem 0;
                        
                        .list {

                            .item {
                                cursor: pointer;
                                padding: .75rem 1rem;
                                margin: 0;
                                transition: all .3s;
                                border-radius: .7rem;
                            }
                        }
                    }
                }

                .btn-purple {
                    width: 100%;
                    border: 1px solid rgba(255, 255, 255, .2);
                }
            }

            .filter-options {

                .item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    border-radius: 1.1rem;
                    padding: .75rem;
                    cursor: pointer;
                    transition: all .2s;

                    &:hover {
                        background-color: rgba(255, 255, 255, .18);
                    }

                    &:hover .circle-container {
                        background-color: var(--color-white);
                    }

                    .left {
                        display: flex;
                        align-items: center;

                        .image {
                            width: 2.9rem;
                            height: 2.9rem;
                            margin-right: 1.25rem;
                            border-radius: .2rem;
                        }
                    }

                    .right {
                        display: flex;
                        align-items: center;

                        .amount {
                            color: #85888A;
                            display: inline-block;
                            margin-right: .9rem;
                        }

                        .circle-container {
                            border-radius: 40rem;
                            width: 1.75rem;
                            height: 1.75rem;
                            border: 2px solid var(--color-white);
                            transition: all .2s;
                        }
                    }
                }
            }
        }
    }

    &__header {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        margin-top: 11.7rem;
    }
    &__title {
        font-weight: 600;
        line-height: 5.63rem;

        font-size: 3.75rem !important;
    }
    &__close {
        @include flex-center;
        width: 3.94rem;
        height: 3.94rem;
        margin-right: -.4rem;
        cursor: pointer;

        img {
            width: 100%;
            height: 100%;
        }
    }
    &__list {
        margin-top: 4.22rem;
        overflow-y: scroll;
        max-height: 70%;

        &::-webkit-scrollbar {
            display: none;
        }
    }
    &__actions {
        display: flex;
        flex-flow: column;
        gap: 1.41rem;
        
        position: absolute;
        bottom: 5rem;
        left: 0;
        width: 100%;

        @media only screen and (max-height: 600px) {
            bottom: 3rem;
        }
    }
}
</style>