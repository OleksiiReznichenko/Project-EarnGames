<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useSlideFunctionsStore } from '@/stores/slideFunctions';
import { useNFTStore } from '@/stores/nft';
import { useUserStore } from '@/stores/user';
import { useBaseStore } from '@/stores/index';
import { getNFTById } from '@/data/nfts';
import { NFTStatus } from '@/typing/game';
import { formatMoney } from '@/services/demo/money';
import MyContentHeader from '@/components/Singular/NFT/MyContentHeader.vue';
import NFTInfoMobile from '@/components/Reusable/NFT/NFTInfoMobile.vue';
import CharacteristicCard from '@/components/Reusable/NFT/CharacteristicCard.vue';
import OffersMobile from '@/components/Reusable/NFT/OffersMobile.vue';
import OriginMobile from '@/components/Reusable/NFT/OriginMobile.vue';
import NFTInfoDesktop from '@/components/Reusable/NFT/NFTInfoDesktop.vue';
import Details from '@/components/Reusable/NFT/Details.vue';
import NFTPriceCard from '@/components/Singular/NFT/NFTPriceCard.vue';
import BaseButton from '@/components/Reusable/NFT/ButtonBase.vue';
import Table from '@/components/Reusable/NFT/Table.vue';
import SuggestPrice from '@/components/Singular/NFT/SuggestPrice.vue';
import AppFooter from '@/components/Singular/App/Footer.vue';

const route = useRoute();
const slideFunctionsStore = useSlideFunctionsStore();
const nftStore = useNFTStore();
const baseStore = useBaseStore();
const { user } = storeToRefs(useUserStore());

// THE ITEM FROM THE URL
const nft = computed(() => getNFTById(route.params.id as string | undefined));
const isOwned = computed(() => !!nft.value && nftStore.isOwned(nft.value.id));
const activeOffer = computed(() => nft.value ? nftStore.getActiveOffer(nft.value.id) : undefined);
const owner = computed(() => isOwned.value ? user.value.username : nft.value?.creator ?? '');

const headersOffers = ['From', 'Validity period', 'Offer price'];
const headersOrigin = ['Name', 'Action', 'Price', 'Time'];

// FICTIONAL OFFERS OF OTHER USERS AND THE OFFER OF THE DEMO USER
const offers = computed(() => {
    if (!nft.value || nft.value.status !== NFTStatus.AUCTION || isOwned.value) return [];
    const list = [
        { from: 'Gohar', validity: 'In 6 days', price: `$ ${formatMoney(Math.round(nft.value.price * .92))}` },
        { from: 'Surfside', validity: 'In 3 days', price: `$ ${formatMoney(Math.round(nft.value.price * .85))}` },
    ];
    if (activeOffer.value) {
        list.unshift({ from: `${user.value.username} (you)`, validity: `Until ${activeOffer.value.expires}`, price: `$ ${formatMoney(activeOffer.value.amount)}` });
    }
    return list;
});

const origin = computed(() => {
    if (!nft.value) return [];
    const list = nft.value.history.map(item => ({ name: item.name, action: item.action, price: item.price ? `$ ${formatMoney(item.price)}` : '-', time: item.time }));
    const owned = nftStore.owned.find(item => item.nft.id === nft.value?.id);
    if (owned && owned.data.source !== 'fixture') {
        list.unshift({
            name: user.value.username,
            action: owned.data.source === 'mysteryBox' ? 'Received' : 'Purchased',
            price: owned.data.source === 'mysteryBox' ? '-' : `$ ${formatMoney(nft.value.price)}`,
            time: new Date(owned.data.date).toISOString().slice(0, 16).replace('T', ' '),
        });
    }
    return list;
});

// TEXT OF THE MAIN BUTTON
const action = computed((): { text: string, disabled: boolean } => {
    if (!nft.value) return { text: '', disabled: true };
    if (isOwned.value) return { text: 'In your collection', disabled: true };
    if (!nft.value.price) return { text: 'Mystery Box reward', disabled: true };
    if (activeOffer.value) return { text: 'Cancel my offer', disabled: false };
    return { text: nft.value.status === NFTStatus.AUCTION ? 'Make an offer' : 'Buy now', disabled: false };
});

const isSuggestPriceOpen = ref(false);

const bet = () => {
    if (action.value.disabled) return;
    if (activeOffer.value) {
        baseStore.notifyResult('Offer', nftStore.cancelOffer(activeOffer.value.id));
        return;
    }
    isSuggestPriceOpen.value = true;
};

const closeBet = () => {
    isSuggestPriceOpen.value = false;
};

// TOGGLE EVENT
const toggleEvent = (event: Event): void => {
    const target = event.target as HTMLElement;
    const parent = target?.closest('.toggle-container');
    const titleContainer = target?.closest('.title-container');
    const descriptionContainer = parent?.querySelector('.description-responsive-container') as HTMLElement;

    if (titleContainer && parent && descriptionContainer && !parent.classList.contains('animating')) {
        const arrow = parent?.querySelector('.arrow');
        let timeoutTime = 700;

        slideFunctionsStore.slideToggle(descriptionContainer, 700);
        titleContainer.setAttribute('aria-expanded', String(titleContainer.getAttribute('aria-expanded') !== 'true'));

        if (arrow){
            arrow.classList.toggle('arrow-responsive-active');
        }

        parent.classList.add('animating');

        setTimeout(() => {
            parent.classList.remove('animating');
        }, timeoutTime);
    }
};
</script>

<template>
    <div v-if="nft" class="page nft-my-market">
        <div @click="toggleEvent" class="inner-container">
            <section class="mobile">
                <MyContentHeader class="nft-my-market__header" :nft="nft" :owner="owner"/>
                <NFTInfoMobile class="nft-my-market__card" :nft="nft"/>
                <button type="button" class="nft-my-market__bet" :disabled="action.disabled" @click="bet">{{ action.text }}</button>
                <div class="toggle-container nft-my-market__characteristic">
                    <div class="title-container">
                        <h3 class="title">Characteristic</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-responsive-container">
                        <div class="nft-my-market__characteristic-content">
                            <CharacteristicCard v-for="item in nft.characteristics" :key="item.name" :name="item.name" :value="item.value" :percent="Number(item.percent.toFixed(2))"/>
                        </div>
                    </div>
                </div>
                <div class="toggle-container nft-my-market__description">
                    <div class="title-container">
                        <h3 class="title">Description</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-responsive-container">
                        <p class="nft-my-market__description-content">{{ nft.description }}</p>
                    </div>
                </div>
                <div class="toggle-container nft-my-market__details">
                    <div class="title-container">
                        <h3 class="title">Details</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-responsive-container">
                        <Details :nft="nft" :owner="owner" />
                    </div>
                </div>
                <div class="toggle-container nft-my-market__offers">
                    <div class="title-container">
                        <h3 class="title">Offers</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-responsive-container">
                        <div class="nft-my-market__offers-content">
                            <OffersMobile v-for="item in offers" :key="item.from" :from="item.from" :validity="item.validity" :price="item.price" />
                            <p v-if="!offers.length">No offers for this item.</p>
                        </div>
                    </div>
                </div>
                <div class="toggle-container nft-my-market__origin">
                    <div class="title-container">
                        <h3 class="title">Origin</h3>
                        <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                    </div>
                    <div class="description-responsive-container">
                        <div class="nft-my-market__origin-content">
                            <OriginMobile v-for="item in origin" :key="item.name + item.time" :name="item.name" :action="item.action" :price="item.price" :time="item.time" />
                        </div>
                    </div>
                </div>
            </section>
            <section class="nft-my-market__desktop desktop">
                <NFTInfoDesktop :nft="nft" :owner="owner" />
                <section class="nft-my-market__desktop-right">
                    <MyContentHeader class="nft-my-market__desktop-header" :nft="nft" :owner="owner"/>
                    <NFTPriceCard class="nft-my-market__price-card" :nft="nft" :is-owned="isOwned" />
                    <BaseButton class="nft-my-market__bet-button" :disabled="action.disabled" @click="bet">{{ action.text }}</BaseButton>
                    <div class="toggle-container nft-my-market__offers-table">
                        <div class="title-container">
                            <h3 class="title">Offers</h3>
                            <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                        </div>
                        <div class="description-responsive-container">
                            <Table :headers="headersOffers" :values="offers.map(item => [item.from, item.validity, item.price])" :price-column="2" :name-column="0" />
                        </div>
                    </div>
                    <div class="toggle-container nft-my-market__origin-table">
                        <div class="title-container">
                            <h3 class="title">Origin</h3>
                            <img src="@/assets/svg/Reusable/arrow3.svg" alt="" class="arrow" />
                        </div>
                        <div class="description-responsive-container">
                            <Table :headers="headersOrigin" :values="origin.map(item => [item.name, item.action, item.price, item.time])" :price-column="2" :name-column="0" />
                        </div>
                    </div>
                </section>
            </section>
        </div>
        <Transition>
            <SuggestPrice
                :class="{'closed': !isSuggestPriceOpen}"
                :nft="nft"
                :mode="nft.status === NFTStatus.AUCTION ? 'offer' : 'buy'"
                :is-open="isSuggestPriceOpen"
                @close="closeBet"
            />
        </Transition>
        <AppFooter />
    </div>
    <div v-else class="page nft-my-market">
        <div class="inner-container nft-my-market__missing">
            <h1 class="title-primary">Item not found</h1>
            <router-link to="/NFTMarket" class="btn btn-yellow">Back to the market</router-link>
        </div>
        <AppFooter />
    </div>
</template>

<style lang="scss" scoped> 
.nft-my-market {
    // background: linear-gradient(196.65deg, #350078 2.27%, #30315A 104.63%), #000000;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    @media only screen and (max-width: 850px) {
        background-image: url('@/assets/img/nft/bgMobile.png');
    }

    @media only screen and (min-width: 850px) {
        background-image: url('@/assets/img/nft/bgNftItemDesktop.jpg');
    }

    .inner-container {
        @include width-restriction;
        position: relative;
        padding: 8rem 6.35rem 9rem;

        @media only screen and (max-width: 850px) {
            padding: 12rem 0 9rem;
        }
    }

    .toggle-container {

        .description-responsive-container {

            @media only screen and (max-width: 850px) {
                padding-top: 1rem;
            }
        }
        
        .title {
            font-weight: 500;
            font-size: 2.5rem;

            @media only screen and (max-width: 850px) {
                font-size: 3.5rem;
            }
        }

        .arrow {
            width: 1.25rem;
            transform: rotate(-180deg);

            @media only screen and (max-width: 850px) {
                transform: rotate(0);
                width: 2rem;
            }
        }
    }

    &__header {
        margin-top: 12.39rem;

        @media only screen and (max-width: 850px) {
            margin-top: 0;
        }
    }
    &__card {
        margin-top: 3.38rem;
    }
    &__bet {
        margin-top: 2.81rem;
        background: #DCB45B;
        backdrop-filter: blur(4.5px);
        border-radius: 5px;
        width: 100%;
        height: 5.63rem;

        font-weight: 400;
        font-size: 2.53rem;
        line-height: 85%;
    }
    &__characteristic {
        margin-top: 5.63rem;
    }
    &__characteristic-content {
        display: grid;
        grid-template-columns: repeat(2, 22rem);
        justify-content: center;
        justify-items: center;
        gap: 1.12rem;
    }
    &__description {
        margin-top: 3.5rem;
    }
    &__description-content {
        font-weight: 400;
        font-size: 2.25rem;
        line-height: 140.5%;
    }
    &__details {
        margin-top: 3.5rem;
    }
    &__offers {
        margin-top: 3.5rem;
    }
    &__offers-content {
        display: flex;
        flex-flow: column;
        gap: 2.11rem;
    }
    &__origin {
        margin-top: 3.5rem;
    }
    &__origin-content {
        display: flex;
        flex-flow: column;
        gap: 2.11rem;
    }
    &__desktop {
        // display: flex;
        display: grid;
        grid-template-columns: 1fr 2fr;
        gap: 2.56rem;
    }
    &__desktop-header {
        margin-top: 5.8rem;
    }
    &__price-card {
        margin-top: 2.14rem;
    }
    &__missing {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 3rem;
        padding-top: 10rem;
        padding-bottom: 10rem;
        font-size: 5rem;
    }

    &__bet:disabled,
    &__bet-button:disabled {
        opacity: .6;
        cursor: default;
    }

    &__bet-button {
        margin-top: 2.14rem;
        margin-bottom: 4rem;
    }
    &__origin-table {
        margin-top: 2.7rem;
    }
}
</style>