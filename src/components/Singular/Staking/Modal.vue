<script setup lang="ts">
import { computed, ref, toRef, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { STAKING_QUOTA, formatRate, getIllustrativeReward, getTokenById } from '@/data/staking';
import { formatMoney, parseMoney } from '@/services/demo/money';
import { useDialog } from '@/composables/useDialog';
import { useStakingStore } from '@/stores/staking';
import { useWalletStore, createOperationId } from '@/stores/wallet';
import { useBaseStore } from '@/stores/index';

const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['close'])

const stakingStore = useStakingStore();
const walletStore = useWalletStore();
const baseStore = useBaseStore();
const { selectedTokenId, activePlan } = storeToRefs(stakingStore);

const container = ref<HTMLElement | null>(null);
const token = computed(() => getTokenById(selectedTokenId.value));
const term = ref(30);
const amount = ref('');
const isAgree = ref(false);
const error = ref('');
// ONE POSITION FOR EVERY OPENING OF THE MODAL
const operationId = ref(createOperationId('stake'));

const close = () => {
    emit('close');
};

useDialog(toRef(props, 'isOpen'), container, close);

watch(() => props.isOpen, open => {
    if (!open) return;
    operationId.value = createOperationId('stake');
    term.value = token.value?.terms[0] ?? 30;
    amount.value = '';
    isAgree.value = false;
    error.value = '';
});

const quota = computed(() => stakingStore.getRemainingQuota(selectedTokenId.value));
const days = computed(() => activePlan.value === 'fix' ? term.value : 30);
const cents = computed(() => parseMoney(amount.value) ?? 0);
const reward = computed(() => token.value ? getIllustrativeReward(cents.value, token.value.apr[activePlan.value], days.value) : 0);

const formatDate = (date: Date): string => date.toISOString().slice(0, 16).replace('T', ' ');
const now = computed(() => props.isOpen ? new Date() : new Date());
const start = computed(() => formatDate(now.value));
const interestStart = computed(() => formatDate(new Date(now.value.getTime() + 24 * 60 * 60 * 1000)));
const end = computed(() => formatDate(new Date(now.value.getTime() + days.value * 24 * 60 * 60 * 1000)));

const chooseTerm = (value: number): void => {
    term.value = value;
};

const setMax = (): void => {
    amount.value = formatMoney(Math.min(walletStore.balance, quota.value)).replace(/,/g, '');
};

const toggleAgree = () => {
    isAgree.value = !isAgree.value;
}

const closeOnWrapper = (event: Event) => {
    const target = event.target as HTMLElement;
    if (!target.classList.contains('modal-wrapper')) return;
    close()
};

const confirm = (): void => {
    if (!isAgree.value) {
        error.value = 'Confirm that you understand this is a demo.';
        return;
    }
    const result = stakingStore.openPosition(operationId.value, selectedTokenId.value, activePlan.value, parseMoney(amount.value), term.value);
    if (!result.ok) {
        error.value = result.message;
        return;
    }
    baseStore.notify('Staking', result.message);
    close();
};
</script>

<template>
    <div class="modal-wrapper" @click="closeOnWrapper" :inert="!props.isOpen">
        <div v-if="token" ref="container" class="staking-modal" role="dialog" aria-modal="true" aria-labelledby="staking-modal-title">
            <div class="left">
                <h2 id="staking-modal-title" class="title">{{ activePlan === 'fix' ? 'FIX Staking' : 'DeFi Staking' }}</h2>
                <div class="company">
                    <img class="logo" :src="token.logo" alt="" />
                    <span class="name">{{ token.name }}</span>
                </div>
                <div class="block type">
                    <span class="block__name">Type</span>
                    <input type="text" class="block__input" :value="activePlan === 'fix' ? 'Fixed term' : 'Flexible'" aria-label="Type" readonly>
                </div>
                <div class="block term">
                    <span class="block__name">Term</span>
                    <div class="term__buttons">
                        <template v-if="activePlan === 'fix'">
                            <button
                                v-for="item in token.terms"
                                :key="item"
                                type="button"
                                class="term__button"
                                :class="{ 'term__button--active': term === item }"
                                :aria-pressed="term === item"
                                @click="chooseTerm(item)"
                            >{{ item }}</button>
                        </template>
                        <span v-else class="term__button term__button--active">Flexible</span>
                    </div>
                </div>
                <div class="block amount">
                    <label for="staking-amount" class="block__name">Blocking amount</label>
                    <div class="block__input amount__block">
                        <input id="staking-amount" type="text" inputmode="decimal" class="amount__input" placeholder="Enter amount" v-model="amount" />
                        <button type="button" class="amount__max" @click="setMax">MAX</button>
                    </div>
                </div>
                <div class="block limit">
                    <span class="block__name">The limit of the blocked amount</span>
                    <div class="limit__blocks">
                        <div class="limit__block">
                            <span class="limit__text limit__key">Min: </span>
                            <span class="limit__text"> $ {{ formatMoney(token.min) }}</span>
                        </div>
                        <div class="limit__block">
                            <span class="limit__text limit__key">Available quota:</span>
                            <span class="limit__text"> $ {{ formatMoney(quota) }}</span>
                        </div>
                        <div class="limit__block">
                            <span class="limit__text limit__key">Total personal quota:</span>
                            <span class="limit__text"> $ {{ formatMoney(STAKING_QUOTA) }}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="right">
                <h2 class="title">Total</h2>
                <div class="block block-1">
                    <div class="block__left">
                        <div class="square"></div>
                        <div class="block-1__line"></div>
                    </div>
                    <div class="block__right">
                        <span class="block__key">Subscription date</span>
                        <span class="block__value">{{ start }}</span>
                    </div>
                </div>
                <div class="block block-2">
                    <div class="block__left">
                        <div class="square"></div>
                        <div class="block-2__line"></div>
                    </div>
                    <div class="block_2__block">
                        <div class="block__right">
                            <span class="block__key">Interest accrual starts</span>
                            <span class="block__value">{{ interestStart }}</span>
                        </div>
                        <div class="block__right">
                            <span class="block__key">Interest period</span>
                            <span class="block__value">1 day</span>
                        </div>
                    </div>
                </div>
                <div class="block block-3">
                    <div class="block__left">
                        <div class="square"></div>
                        <div class="block-2__line"></div>
                    </div>
                    <div class="block_3__block">
                        <div class="block__right">
                            <span class="block__key">{{ activePlan === 'fix' ? 'End of the term' : 'Example period, 30 days' }}</span>
                            <span class="block__value">{{ end }}</span>
                        </div>
                        <div class="block__right block__right--bottom">
                            <span class="block__key">Close the position at any time <br> to return the amount to your balance</span>
                        </div>
                    </div>
                </div>
                <div class="calculation">
                    <h2 class="calculation__key">Illustrative APR</h2>
                    <span class="calculation__value">{{ formatRate(token.apr[activePlan]) }}</span>
                </div>
                <p class="demo-note">Example reward for {{ days }} days: $ {{ formatMoney(reward) }}. Illustrative only, it is not added to the balance and is not a promise of any return.</p>
                <div class="agreement">
                    <button type="button" class="picker" role="checkbox" :aria-checked="isAgree" aria-labelledby="staking-agreement" @click="toggleAgree">
                        <img class="check-mark" :class="{ 'check-mark--active': isAgree }"
                            src="@/assets/svg/Staking/checkmark.svg" alt="" />
                    </button>
                    <span id="staking-agreement" class="agreement__text">I understand that this is a demo <br class="desktop"> and no real funds are staked</span>
                </div>
                <p v-if="error" class="form-error" role="alert">{{ error }}</p>
                <button type="button" class="confirm" @click="confirm">Confirm</button>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.staking-modal {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #08021E;
    backdrop-filter: blur(28px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 10px;
    display: flex;
    flex-flow: row;

    @media only screen and (max-width: 850px) {
        width: 70%;
        flex-flow: column;
        // top: 9.5rem;
        // transform: translate(-50%, 0);
        overflow-y: scroll;
        height: 90vh;
    }

    @media only screen and (min-width: 850px) {
        max-height: calc(100vh - 32px);
        overflow-y: auto;
    }

    @media only screen and (max-width: 750px) {
        width: 75%;
    }

    @media only screen and (max-width: 600px) {
        width: 90%;
    }

    @media only screen and (max-width: 450px) {
        width: 92%;
    }

    .left {
        padding: 4.23rem 2.56rem 9.59rem 4.28rem;
        display: flex;
        flex-flow: column;
        flex-grow: 1;

        @media (max-width: 850px) {
            padding: 3.38rem 3.38rem 4.22rem;
        }

        .title {
            font-weight: 700;
            font-size: 4.11rem;
            line-height: 5.05rem;

            @media (max-width: 850px) {
                line-height: 4.22rem;
            }

            @media only screen and (max-width: 850px) {
                font-size: 23px !important;
            }
        }

        .company {
            margin-top: 1.97rem;
            display: flex;
            flex-flow: row;
            align-items: center;
            gap: 1.28rem;

            @media (max-width: 850px) {
                margin-top: 1.41rem;
                gap: 1.41rem;
            }
        }

        .img {
            width: 4.28rem;
            height: 4.28rem;

            @media (max-width: 850px) {
                width: 4.22rem;
                height: 4.22rem;
            }
        }

        .name {
            font-weight: 700;
            font-size: 1.71rem;
            line-height: 2.14rem;

            @media (max-width: 850px) {
                line-height: 3.52rem;
            }

            @media only screen and (max-width: 850px) {
                font-size: 19px !important;
            }
        }

        .type {
            margin-top: 3.42rem;

            @media (max-width: 850px) {
                margin-top: 3.52rem;
            }
        }

        .block {
            display: flex;
            flex-flow: column;
            gap: 1.28rem;

            @media (max-width: 850px) {
                gap: 1.41rem;
            }
        }

        .block__name {
            font-weight: 600;
            font-size: 1.71rem;
            line-height: 85%;

            @media (max-width: 850px) {
                font-size: 2.25rem;
            }

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }
        }

        .block__input {
            text-align: left;
            padding: 1.54rem 1.71rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;

            font-weight: 600;
            font-size: 1.54rem;
            line-height: 85%;

            @media (max-width: 850px) {
                padding: 1.83rem 2.81rem;
            }

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }
        }

        .block__input::placeholder {
            font-weight: 600;
            font-size: 1.54rem;
            line-height: 85%;
            color: white;

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }
        }

        .type__button:hover {
            filter: brightness(75%);
        }

        .term {
            margin-top: 2.74rem;

            @media (max-width: 850px) {
                margin-top: 2.81rem;
            }
        }

        .term__buttons {
            display: flex;
            flex-flow: row;
            align-items: center;
            gap: 0.94rem;

            @media (max-width: 850px) {
                gap: 2.11rem;
            }
        }

        .term__button {
            width: 9.93rem;
            height: 3.42rem;

            font-weight: 400;
            font-size: 1.71rem;
            line-height: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 8px;
            background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
            backdrop-filter: blur(8px);

            @media (max-width: 850px) {
                width: 7.74rem;
                height: 4.93rem;
                line-height: 2.67rem;
            }

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }
        }

        .term__button--active {
            background: linear-gradient(90.33deg, rgba(253, 253, 253, 0.1) 0.24%, rgba(143, 0, 255, 0.1) 0.25%, rgba(143, 0, 255, 0.049) 94.13%);
            border-color: rgba(144, 55, 214, 1);
        }

        .term__button:hover {
            filter: brightness(75%);
        }

        .amount {
            margin-top: 2.34rem;

            @media (max-width: 850px) {
                margin-top: 2.81rem;
            }
        }

        .amount__block {
            display: flex;
            flex-flow: row;
            align-items: center;
            justify-content: space-between;
            gap: 1.71rem;
        }

        .amount__input {
            width: 100%;
            font-weight: 600;
            font-size: 1.54rem;
            line-height: 85%;

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }
        }

        .amount__input::placeholder {
            color: white;
            font-weight: 600;
            font-size: 1.54rem;
            line-height: 85%;

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }
        }

        .amount__max {
            font-weight: 600;
            font-size: 1.54rem;
            line-height: 85%;
            color: #B960FF;

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }
        }

        .limit {
            margin-top: 2.86rem;
            display: flex;
            flex-flow: column;
            gap: 1.28rem;

            @media (max-width: 850px) {
                margin-top: 2.81rem;
                gap: 1.41rem;
            }
        }

        .limit__blocks {
            display: flex;
            flex-flow: column;
            gap: 1.34rem;

            @media (max-width: 850px) {
                gap: 1.41rem;
            }
        }

        .limit__text {
            font-weight: 400;
            font-size: 1.54rem;
            line-height: 85%;

            @media only screen and (max-width: 850px) {
                font-size: 13px !important;
            }
        }

        .limit__key {
            color: rgba(255, 255, 255, 0.7);
        }
    }

    .right {
        backdrop-filter: blur(28px);
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 5rem 2.56rem 3rem;
        display: flex;
        flex-flow: column;
        flex-grow: 1;

        @media (max-width: 850px) {
            padding: 3.52rem 2.81rem 5.49rem;
        }

        .title {
            font-weight: 700;
            font-size: 2.74rem;
            line-height: 3.42rem;

            @media (max-width: 850px) {
                line-height: 4.22rem;
            }

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }
        }

        .block-1 {
            margin-top: 1.36rem;

            @media (max-width: 850px) {
                margin-top: 2.11rem;
            }
        }

        .block {
            display: flex;
            flex-flow: row;
            gap: 1.32rem;

            @media (max-width: 850px) {
                gap: 1.41rem
            }
        }

        .block__left {
            display: flex;
            flex-flow: column;
            align-items: center;
            gap: 0.38rem;

            @media (max-width: 850px) {
                gap: 0.62rem;
            }
        }

        .square {
            width: 0.94rem;
            height: 0.94rem;
            background: #DCB45B;
            transform: rotate(-45deg);

            @media (max-width: 850px) {
                width: 1.54rem;
                height: 1.54rem;
            }
        }

        .block-1__line {
            width: 2px;
            height: 4.28rem;
            background: rgba(255, 255, 255, 0.07);

            @media (max-width: 850px) {
                height: 11.26rem;
            }
        }

        .block__right {
            display: flex;
            flex-flow: row;
            gap: 1.71rem;
            justify-content: space-between;

            @media (max-width: 850px) {
                flex-flow: column;
                gap: 1.12rem;
                justify-content: flex-start;
                align-items: baseline;
            }
        }

        .block__right--bottom {
            @media (max-width: 850px) {
                margin-top: auto;
            }
        }

        .block__key {
            white-space: nowrap;
            font-weight: 600;
            font-size: 1.2rem;
            line-height: 85%;
            color: rgba(255, 255, 255, 0.6);

            @media only screen and (max-width: 850px) {
                font-size: 13px !important;
            }
        }

        .block__value {
            white-space: nowrap;
            font-weight: 600;
            font-size: 1.2rem;
            line-height: 85%;
            text-align: right;

            @media only screen and (max-width: 850px) {
                font-size: 13px !important;
            }
        }

        .block-2__line {
            width: 2px;
            height: 7.44rem;
            background: rgba(132, 255, 10, 0.5);

            @media (max-width: 850px) {
                height: 16.61rem;
            }

        }

        .block_2__block {
            display: flex;
            flex-flow: column;
            gap: 2.56rem;

            @media (max-width: 850px) {
                gap: 2.81rem;
            }
        }

        .block_3__block {
            display: flex;
            flex-flow: column;
            gap: 3.76rem;
            width: 100%;

            @media (max-width: 850px) {
                gap: 4.92rem;
            }
        }

        .calculation {
            margin-top: 2.56rem;
            display: flex;
            flex-flow: row;
            align-items: center;
            gap: 1.71rem;
            justify-content: space-between;
            width: 100%;

            @media (max-width: 850px) {
                margin-top: 3.8rem;
            }
        }

        .calculation__key {
            font-weight: 600;
            font-size: 1.71rem;
            line-height: 85%;

            @media only screen and (max-width: 850px) {
                font-size: 17px !important;
            }
        }

        .calculation__value {
            font-weight: 600;
            font-size: 1.71rem;
            line-height: 85%;
            color: #84FF0A;

            @media only screen and (max-width: 850px) {
                font-size: 19px !important;
            }
        }

        .agreement {
            margin-top: auto;
            display: flex;
            flex-flow: row;
            gap: 1.54rem;
            align-items: center;

            @media (max-width: 850px) {
                margin-top: 4.22rem;
                gap: 2.11rem;
            }
        }

        .picker {
            position: relative;
            min-width: 24px;
            min-height: 24px;
            max-width: 24px;
            max-height: 24px;
            border: 2px solid white;
            border-radius: 5px;
        }

        .check-mark {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 12px;
            height: 9px;
            opacity: 0;
            transition: all 0.3s;
        }

        .check-mark--active {
            opacity: 1;
        }

        .agreement__text {
            font-weight: 500;
            font-size: 1.2rem;
            line-height: 112%;
            /* or 16px */

            letter-spacing: 0.025em;

            @media only screen and (max-width: 850px) {
                font-size: 13px !important;
            }
        }

        .agreement__link {
            font-weight: 500;
            font-size: 1.2rem;
            line-height: 112%;
            /* or 16px */

            letter-spacing: 0.025em;
            color: rgba(220, 180, 91, 1);

            @media only screen and (max-width: 850px) {
                font-size: 13px !important;
            }
        }

        .agreement__link:hover {
            filter: brightness(75%);
        }

        .confirm {
            margin-top: 2.56rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 5px;
            border: 1px solid rgba(255, 255, 255, 1);

            padding: 1rem 2.56rem;
            width: 100%;

            font-weight: 500;
            font-size: 1.71rem;
            line-height: 112%;

            letter-spacing: 0.025em;

            @media (max-width: 850px) {
                margin-top: 4.64rem;
                padding: 1.62rem 2.81rem;
            }

            @media only screen and (max-width: 850px) {
                font-size: 19px !important;
            }
        }

        .confirm:hover {
            filter: brightness(75%);
        }
    }
}
</style>