<script setup lang="ts">
import { computed, ref, toRef, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { formatMoney, parseMoney } from '@/services/demo/money';
import { useDialog } from '@/composables/useDialog';
import { useWalletStore, createOperationId, WITHDRAWAL_FEE } from '@/stores/wallet';
import { useUserStore } from '@/stores/user';
import { useBaseStore } from '@/stores/index';

// GET HANDLER FROM PARENT
const props = defineProps({
    handler: {
        type: Object as () => { handleOpenPopup: () => void },
        required: true
    },
    isOpen: {
        type: Boolean,
        default: false
    }
});

const walletStore = useWalletStore();
const baseStore = useBaseStore();
const { user } = storeToRefs(useUserStore());

const container = ref<HTMLElement | null>(null);
const amount = ref('');
const error = ref('');
// ONE WITHDRAWAL FOR EVERY OPENING OF THE POPUP
const operationId = ref(createOperationId('withdrawal'));

const close = (): void => {
    if (props.isOpen) props.handler.handleOpenPopup();
};

useDialog(toRef(props, 'isOpen'), container, close);

watch(() => props.isOpen, open => {
    if (!open) return;
    operationId.value = createOperationId('withdrawal');
    amount.value = '';
    error.value = '';
});

const total = computed(() => {
    const cents = parseMoney(amount.value);
    return cents === null ? 0 : cents + WITHDRAWAL_FEE;
});

const setMax = (): void => {
    amount.value = formatMoney(walletStore.getMaxWithdrawal()).replace(/,/g, '');
};

const confirm = (): void => {
    const result = walletStore.withdraw(operationId.value, parseMoney(amount.value));
    if (!result.ok) {
        error.value = result.message;
        return;
    }
    baseStore.notify('Withdrawal', result.message);
    close();
};
</script>

<template>
    <div class="popup" :inert="!props.isOpen">
        <div class="popup__overlay" @click="close"></div>
        <div ref="container" class="popup__content" role="dialog" aria-modal="true" aria-labelledby="withdraw-title">
            <div class="popup__content__wrapper">
                <span id="withdraw-title" class="popup__content__title">Withdraw</span>
                <div class="popup__content__user">
                    <img :src="user.avatar" alt="" class="popup__content__user__img">
                    <span class="popup__content__user__text">$ {{ user.balanceText }}</span>
                </div>
                <span class="popup__content__info first">Currency</span>
                <div class="popup__content__stream-button__box">
                    <div class="popup__content__stream-button">
                        <span class="popup__content__stream-button__text">Demo USD</span>
                    </div>
                </div>
                <span class="popup__content__info">Receiving wallet</span>
                <input value="Demo wallet, local only" type="text" class="popup__content__input" aria-label="Receiving wallet" readonly>
                <label for="withdraw-amount" class="popup__content__info">Amount</label>
                <div class="popup__content__last-input ">
                    <input id="withdraw-amount" placeholder="100" type="text" inputmode="decimal" class="popup__content__input" v-model="amount">
                    <button type="button" class="popup__content__input__max" @click="setMax">MAX</button>
                </div>
                <div class="popup__content__text">
                    <span class="popup__content__text__grey">Demo network fee:</span>
                    <span class="popup__content__text__white">&nbsp;$ {{ formatMoney(WITHDRAWAL_FEE) }}</span>
                </div>
                <div class="popup__content__text second">
                    <span class="popup__content__text__grey">Total:</span>
                    <span class="popup__content__text__yellow">&nbsp;$ {{ formatMoney(total) }}</span>
                </div>
                <p v-if="error" class="form-error" role="alert">{{ error }}</p>
                <button type="button" class="popup__content__button" @click="confirm">Confirm</button>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.popup {
    z-index: 1000;
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    transition: all .3s;

    &__overlay {
        height: 100%;
        width: 100%;
        background: rgba(0, 0, 0, 0.7);
        cursor: pointer;
        transition: all .3s;
    }

    &__sort-dropdown {
        position: absolute;
        top: 110%;
        left: 0;
        z-index: 1000;
        border: none;
        background: #2E2E2E;
        border-radius: 15px;
        width: 100%;
        padding: 1.5rem 0;
        transition: all .3s;

        &__parameter {
            width: 100%;
            font-weight: 600;
            font-size: 1.71rem;
            line-height: 85%;
            padding: 1rem 2.25rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-radius: .6rem;

            &:hover>span {
                opacity: 0.8;
            }
        }
    }

    &__content {
        z-index: 10000;
        @include abs-center;
        width: 43rem;
        height: 66.6rem;
        max-width: calc(100vw - 32px);
        max-height: calc(100vh - 32px);
        overflow-y: auto;
        background: #292524;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.37);
        border-radius: 15px;
        transition: all .3s;


        @media only screen and (min-width: 850px) and (max-height: 1100px) {
            transform: translate(-50%, -50%) scale(1);
        }

        @media only screen and (min-width: 850px) and (max-height: 1000px) {
            transform: translate(-50%, -50%) scale(0.9);
        }

        @media only screen and (min-width: 850px) and (max-height: 900px) {
            transform: translate(-50%, -50%) scale(0.85);
        }

        @media only screen and (max-width: 850px) {
            @include width-restriction;
            height: 70vh;
            max-height: 800px;
            min-height: 450px;
        }

        &__text {
            display: flex;
            margin-top: 2.6rem;

            &.second {
                margin-top: 2rem;
            }

            &__grey,
            &__yellow,
            &__white {
                font-size: 1.54rem;
                line-height: 85%;
                color: rgba(255, 255, 255, 0.7);
            }

            &__yellow {
                color: rgba(220, 180, 91, 1);
            }

            &__white {
                color: rgba(255, 255, 255, 1);
            }

        }

        &__user {
            display: flex;
            align-items: center;
            align-self: flex-start;
            gap: 1.3rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 30px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            height: 3.43rem;
            margin: 1.3rem 0 1.5rem;

            &__img {
                border-radius: 100%;
                width: 3.43rem;
                height: 3.43rem;
            }

            &__text {
                font-weight: 500;
                font-size: 1.4rem;
                line-height: 1.65rem;
                margin-right: 1rem;
            }
        }

        &__wrapper {
            padding: 4.3rem 4.3rem 3rem;
            display: flex;
            flex-direction: column;
            height: 100%;

            @media only screen and (max-width: 850px) {
                width: 100%;
                height: 100%;
                padding: 4rem 2.5rem;

            }
        }

        &__descr {
            font-size: 1.55rem;
            line-height: 140%;
            color: var(--color-white);
            opacity: 0.8;
        }

        &__title {
            font-weight: 700;
            font-size: 4.15rem;
            line-height: 5.1rem;
        }

        &__info {
            margin-top: 2.6rem;
            font-weight: 600;
            font-size: 1.71rem;
            line-height: 85%;
            width: 49rem;

            &.first {
                margin-top: 1.1rem;
            }
        }

        &__last-input {
            width: 100%;
            position: relative;
        }

        &__input,
        &__stream-button {
            margin-top: 1.3rem;
            font-weight: 600;
            font-size: 1.71rem;
            line-height: 85%;
            padding: 1.65rem 2.6rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            color: #FFF;
            width: 100%;

            &::placeholder {
                opacity: 0.6;
            }

            &__max {
                position: absolute;
                font-weight: 600;
                font-size: 1.55rem;
                line-height: 85%;
                color: #B960FF;
                right: 1.71rem;
                top: 3.5rem;
            }
        }

        &__stream-button {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;

            &__box {
                width: 100%;
                position: relative;
            }
        }

        &__button {
            width: 100%;
            font-weight: 500;
            margin-top: auto;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 5px;
            padding: 1rem 4.9rem;
            font-size: 1.71rem;
            line-height: 112%;
            letter-spacing: 0.025em;
            border: 1px solid rgba(255, 255, 255, 1);

            &:hover {
                opacity: 0.8;
            }

            @media only screen and (max-width: 850px) {
                margin-top: auto;
                width: 100%;
            }
        }
    }
}
</style>