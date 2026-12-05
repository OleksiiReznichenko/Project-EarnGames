<script setup lang="ts">
import { computed, ref, toRef, watch, type PropType } from 'vue';
import type { NFT } from '@/typing/game';
import { DEMO_ETH_RATE } from '@/data/nfts';
import { formatMoney, parseMoney } from '@/services/demo/money';
import { useDialog } from '@/composables/useDialog';
import { useNFTStore } from '@/stores/nft';
import { useWalletStore, createOperationId } from '@/stores/wallet';
import { useBaseStore } from '@/stores/index';
import OfferSelect from '@/components/Reusable/NFT/OfferSelect.vue';
import OfferDate from '@/components/Reusable/NFT/OfferDate.vue';

const props = defineProps({
    nft: {
        type: Object as PropType<NFT>,
        required: true
    },
    // BUY IMMEDIATELY OR SUGGEST A PRICE
    mode: {
        type: String as PropType<'buy' | 'offer'>,
        default: 'offer'
    },
    isOpen: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['close']);

const nftStore = useNFTStore();
const walletStore = useWalletStore();
const baseStore = useBaseStore();

const container = ref<HTMLElement | null>(null);
const amount = ref('');
const expires = ref('');
const error = ref('');
// ONE IDENTIFIER FOR EVERY OPENING OF THE MODAL, A REPEATED CLICK CANNOT CREATE A SECOND OFFER
const operationId = ref(createOperationId('offer'));

const ethPrice = computed(() => (props.nft.price / DEMO_ETH_RATE).toFixed(3));

const close = () => {
    emit('close');
};

useDialog(toRef(props, 'isOpen'), container, close);

watch(() => props.isOpen, open => {
    if (!open) return;
    operationId.value = createOperationId('offer');
    amount.value = '';
    expires.value = new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    error.value = '';
});

const closeOnWrapper = (event: Event) => {
    const target = event.target as HTMLElement;
    if (!target.classList.contains('modal-wrapper')) return;
    close()
};

const confirm = (): void => {
    const result = props.mode === 'buy'
        ? nftStore.buy(props.nft.id)
        : nftStore.makeOffer(operationId.value, props.nft.id, parseMoney(amount.value), expires.value);

    if (!result.ok) {
        error.value = result.message;
        return;
    }
    baseStore.notify(props.mode === 'buy' ? 'Purchase' : 'Offer', result.message);
    close();
};
</script>

<template>
    <div @click="closeOnWrapper" class="modal-wrapper" :inert="!props.isOpen">
        <div
            ref="container"
            class="nft-bet-price"
            role="dialog"
            aria-modal="true"
            :aria-label="props.mode === 'buy' ? 'Buy an item' : 'Suggest a price'"
        >
            <div class="inner-container">
                <h2 class="nft-bet-price__name">{{ props.mode === 'buy' ? 'Buy now' : 'Suggest a price' }}</h2>
                <div class="nft-bet-price__converter">
                    <img class="nft-bet-price__converter-img" src="@/assets/svg/dollar.svg" alt=""/>
                    <span class="nft-bet-price__converter-crypto">$ {{ formatMoney(props.nft.price) }}&nbsp; </span>
                    <span class="nft-bet-price__converter-money"> ≈ {{ ethPrice }} ETH</span>
                </div>
                <div v-if="props.mode === 'offer'" class="nft-bet-price__offer">
                    <div class="nft-bet-price__offer-header">
                        <span class="nft-bet-price__offer-title">Offer</span>
                        <span class="nft-bet-price__offer-available mobile">Available balance: $ {{ walletStore.balanceText }}</span>
                    </div>
                    <OfferSelect class="nft-bet-price__offer-select" v-model="amount" />
                    <span class="nft-bet-price__offer-available desktop">Available balance: $ {{ walletStore.balanceText }}</span>
                </div>
                <div v-else class="nft-bet-price__offer">
                    <div class="nft-bet-price__offer-header">
                        <span class="nft-bet-price__offer-title">{{ props.nft.name }}</span>
                    </div>
                    <span class="nft-bet-price__offer-available">Available balance: $ {{ walletStore.balanceText }}</span>
                    <span class="nft-bet-price__offer-available">Balance after purchase: $ {{ formatMoney(walletStore.balance - props.nft.price) }}</span>
                </div>
                <div class="nft-bet-price__offer-exp">
                    <template v-if="props.mode === 'offer'">
                        <span class="nft-bet-price__offer-exp-title">Offer expires</span>
                        <OfferDate class="nft-bet-price__offer-exp-datepicker" v-model="expires" />
                    </template>
                    <div class="nft-bet-price__offer-exp-notification">
                        <img src="@/assets/svg/nft/!.svg" alt="" />
                        <span v-if="props.mode === 'offer'" class="nft-bet-price__offer-exp-notification-text">Demo only. The offered amount is reserved in your demo balance and returned when the offer is cancelled or expires. No real funds or blockchain are used.</span>
                        <span v-else class="nft-bet-price__offer-exp-notification-text">Demo only. The price is taken from your fictional balance and the item is added to your collection in this browser. No real funds or blockchain are used.</span>
                    </div>
                    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
                </div>
                <div class="nft-bet-price__actions">
                    <button type="button" class="nft-bet-price__button nft-bet-price__cancel" @click="close">Cancel</button>
                    <button type="button" class="nft-bet-price__button nft-bet-price__confirm" @click="confirm">Confirm</button>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.nft-bet-price {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 100000;

    // background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
    // backdrop-filter: blur(28px);
    background-color: #25164D;

    // background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.15) 0.24%, rgba(240, 237, 247, 0.1) 94.13%);
    // backdrop-filter: blur(8px);
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, .2);

    padding: 3.52rem 2.81rem 4.22rem;

    min-height: 620px;
    max-height: min(850px, calc(100vh - 32px));
    overflow-y: auto;

    @media only screen and (max-width: 850px) {
        width: 60rem;
        padding: 3.5rem 2.8rem 3.5rem;
    }

    @media only screen and (max-width: 850px) and (max-height: 700px) {
        min-height: 540px;
    }

    @media only screen and (max-width: 850px) and (max-height: 600px) {
        min-height: 470px;
    }

    @media only screen and (max-height: 520px) {
        min-height: 440px;
    }

    @media only screen and (max-width: 500px) {
        width: 90%;
    }

    @media only screen and (min-width: 850px) and (max-height: 500px) {
        min-height: 400px;
    }

    @media only screen and (min-width: 1650px) {
        height: 80vh;
        min-height: 62rem;
    }

    @media (min-width: 850px) {
        padding: 4rem 3.5rem;
    }

    .inner-container {
        width: 100%;
        height: 100%;
        min-height: 550px;
        position: relative;

        @media only screen and (max-width: 850px) {
            min-height: 570px;
        }

        @media only screen and (max-width: 850px) and (max-height: 700px) {
            min-height: 520px;
        }

        @media only screen and (max-width: 850px) and (max-height: 600px) {
            min-height: 450px;
        }

        @media only screen and (max-height: 520px) {
            min-height: 420px;
        }

        @media only screen and (min-width: 850px) and (max-height: 500px) {
            min-height: 370px;
        }
    }

    &__name {
        font-weight: 600;
        font-size: 4.11rem;
        line-height: 5.05rem;
    }
    &__converter {
        display: flex;
        flex-flow: row;
        align-items: center;
        margin-top: 2.14rem;
    }
    &__converter-img {
        width: 3.25rem;
    }
    &__converter-crypto {
        font-weight: 700;
        font-size: 1.71rem;
        line-height: 2.14rem;

        display: block;
        margin-left: 1.28rem;
    }
    &__converter-money {
        font-weight: 700;
        font-size: 1.71rem;
        line-height: 2.14rem;
        opacity: 0.6;
    }
    &__offer {
        margin-top: 4rem;

        @media only screen and (max-width: 850px) and (max-height: 520px) {
            margin-top: 2rem;
        }
    }
    &__offer-header {
        display: flex;
        flex-flow: row;
        align-items: baseline;
        gap: 1.41rem;
    }
    &__offer-title {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;
    }
    &__offer-select {
        margin-top: 1.2rem;
    }
    &__offer-available {
        margin-top: 1.88rem;
        display: block;
        text-align: end;

        font-weight: 600;
        font-size: 1.37rem;
        line-height: 85%;

        opacity: 0.6;
    }
    &__offer-exp {
        margin-top: 2.4rem;
    }
    &__offer-exp-title {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;
    }
    &__currency {
        margin-top: 2.11rem;
        display: inline-block;
        width: 100%;
        margin-left: auto;
        text-align: right;
        font-weight: 600;
        font-size: 1.37rem;
        line-height: 85%;
        white-space: nowrap;

        opacity: 0.6;
    }
    &__offer-exp-datepicker {
        margin-top: 1rem;
    }
    &__offer-exp-notification {
        display: flex;
        flex-flow: row;
        gap: 1.28rem;
        margin-top: 2.82rem;

        width: 100%;

        align-items: flex-start;
    }
    &__offer-exp-notification-text {
        font-weight: 500;
        line-height: 140%;
        opacity: 0.6;

        display: block;

        @media (min-width: 850px) {
            width: 42rem;
        }
    }
    &__actions {
        // margin-top: 20rem;
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        display: flex;
        flex-flow: column;
        gap: 1.28rem;
        @media (min-width: 850px) {
            flex-flow: row;
            gap: 1.28rem;
        }
    }
    &__button {
        width: 100%;
        font-weight: 600;
        font-size: 2.05rem;
        line-height: 85%;
        height: 4.28rem;
        border-radius: 10px;
        // border: 1px solid #9037D6;
        @media (min-width: 850px) {
            width: 50%;
        }
    }
    &__cancel {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);

        &:hover {
            background: rgba(255, 255, 255, 0.2);
        }
    }
    &__confirm {
        background: #6A369D;
        border: 1px solid rgba(255, 255, 255, 0.2);

        &:hover {
            background: color.adjust(#6A369D, $lightness: -5%);
        }
    }
}
</style>