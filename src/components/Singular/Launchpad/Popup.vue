<script setup lang="ts">
import { computed, ref, toRef, watch, type PropType } from 'vue';
import type { Project } from '@/data/projects';
import { formatMoney, parseMoney } from '@/services/demo/money';
import { useDialog } from '@/composables/useDialog';
import { useLaunchpadStore } from '@/stores/launchpad';
import { useWalletStore, createOperationId } from '@/stores/wallet';
import { useBaseStore } from '@/stores/index';

// GET HANDLER FROM PARENT
const props = defineProps({
    project: {
        type: Object as PropType<Project>,
        required: true
    },
    handler: {
        type: Object as () => { handleOpenPopup: () => void },
        required: true
    },
    isOpen: {
        type: Boolean,
        default: false
    }
});

const launchpadStore = useLaunchpadStore();
const walletStore = useWalletStore();
const baseStore = useBaseStore();

const container = ref<HTMLElement | null>(null);
const amount = ref('');
const isAgree = ref(false);
const error = ref('');
// ONE COMMITMENT FOR EVERY OPENING OF THE POPUP
const operationId = ref(createOperationId('launchpad'));

const limit = computed(() => launchpadStore.getRemainingLimit(props.project));

const close = (): void => {
    if (props.isOpen) props.handler.handleOpenPopup();
};

useDialog(toRef(props, 'isOpen'), container, close);

watch(() => props.isOpen, open => {
    if (!open) return;
    operationId.value = createOperationId('launchpad');
    amount.value = '';
    isAgree.value = false;
    error.value = '';
});

const setMax = (): void => {
    amount.value = formatMoney(Math.min(limit.value, walletStore.balance)).replace(/,/g, '');
};

const confirm = (): void => {
    if (!isAgree.value) {
        error.value = 'Confirm that you understand this is a demo.';
        return;
    }
    const result = launchpadStore.invest(operationId.value, props.project.id, parseMoney(amount.value));
    if (!result.ok) {
        error.value = result.message;
        return;
    }
    baseStore.notify('Launchpad', result.message);
    close();
};
</script>

<template>
    <div class="popup__overlay" @click="close"></div>
    <div ref="container" class="popup__content" role="dialog" aria-modal="true" aria-labelledby="invest-title" :inert="!props.isOpen">
        <div class="popup__content__wrapper">
            <h2 id="invest-title" class="popup__content__title">Invest in the project</h2>
            <div class="popup__content__project-name">
                <div class="popup__content__project-name__img">
                    <img src="@/assets/img/Launchpad/popup-project-img.png" alt=""
                        class="popup__content__project-name__img__inside">
                </div>
                <span class="popup__content__project-name__text">{{ props.project.name }}</span>
            </div>
            <div class="popup__content__info">
                <div class="popup__content__info__el">
                    <span class="popup__content__info__el__text">Max commitment limit</span>
                    <span class="popup__content__info__el__number">$ {{ formatMoney(limit) }}</span>
                </div>
                <div class="popup__content__info__el">
                    <span class="popup__content__info__el__text">Demo wallet balance</span>
                    <span class="popup__content__info__el__number">$ {{ walletStore.balanceText }}</span>
                </div>
            </div>
            <div class="popup__content__amount">
                <label for="invest-amount" class="popup__content__amount__title">Amount</label>
                <div class="popup__content__amount__input-box">
                    <input id="invest-amount" v-model="amount" placeholder="Enter amount" type="text" inputmode="decimal" class="popup__content__amount__input-box__input" />
                    <button type="button" class="popup__content__amount__input-box__max-button" @click="setMax">MAX</button>
                </div>
            </div>
            <div class="popup__content__agree">
                <label class="popup__content__agree__input__label">
                    <input v-model="isAgree" type="checkbox" class="popup__content__agree__input" aria-describedby="invest-agreement" />
                </label>
                <div class="popup__content__agree__el">
                    <span id="invest-agreement" class="popup__content__agree__el__text">I understand that this is a demo and no real funds are invested</span>
                </div>
            </div>
            <p v-if="error" class="form-error" role="alert">{{ error }}</p>
            <div class="popup__content__buttons">
                <button type="button" @click="close" class="popup__content__buttons__cancel">Cancel</button>
                <button type="button" class="popup__content__buttons__confirm btn-purple" @click="confirm">Confirm</button>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.popup {
    &__overlay {
        z-index: 1000;
        position: fixed;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        background: rgba(0, 0, 0, 0.39);
        backdrop-filter: blur(6.5px);
        cursor: pointer;
    }

    &__content {
        z-index: 10000;
        position: fixed;
        top: 20%;
        left: calc((100% - 49rem) / 2);
        background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
        backdrop-filter: blur(28px);
        border-radius: 10px;

        @media only screen and (max-width: 850px) {
            top: 10rem;
            height: calc(100vh - 12rem);
            width: calc(100vw - 6rem);
            margin-left: auto;
            margin-right: auto;
            left: 0;
            right: 0;
        }

        &__wrapper {
            padding: 4.3rem 2.6rem 3rem;

            @media only screen and (max-width: 850px) {
                height: 100%;
                display: flex;
                flex-direction: column;
            }
        }

        &__title {
            font-weight: 700;
            font-size: 48px;
            line-height: 59px;
            display: inline;
        }

        &__project-name {
            margin-top: 2.14rem;
            display: flex;
            align-items: center;
            gap: 1.71rem;

            &__text {
                font-weight: 700;
                font-size: 1.71rem;
                line-height: 2.14rem;
            }

            &__img {
                background: #49344D;
                mix-blend-mode: normal;
                border-radius: 25px;
                width: 4.3rem;
                height: 4.3rem;
                display: flex;
                align-items: center;
                justify-content: center;

                &__inside {
                    width: 3.5rem;
                    height: 3.5rem;
                    mix-blend-mode: lighten;
                }
            }
        }

        &__info {
            margin-top: 5.46rem;
            display: flex;
            flex-direction: column;
            gap: 2.57rem;
            width: 100%;

            &__el {
                width: 100%;
                display: flex;
                justify-content: space-between;

                &__text {
                    font-weight: 600;
                    font-size: 1.71rem;
                    line-height: 85%;
                    color: rgba(255, 255, 255, 0.6);
                }

                &__number {
                    font-weight: 600;
                    font-size: 2.06rem;
                    line-height: 85%;
                }
            }
        }

        &__amount {
            margin-top: 3.43rem;
            display: flex;
            flex-direction: column;
            gap: 1.3rem;

            &__title {
                font-weight: 600;
                font-size: 1.71rem;
                line-height: 85%;
            }

            &__input-box {
                width: 100%;
                display: flex;
                position: relative;

                &__input {
                    width: 100%;
                    padding: 1.54rem 1.71rem;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    width: 44rem;

                    &,
                    &::placeholder {
                        width: 100%;
                        font-weight: 600;
                        font-size: 1.54rem;
                        line-height: 85%;
                        color: #FFF;
                    }
                }

                &__max-button {
                    position: absolute;
                    right: 1.71rem;
                    top: 1.8rem;
                    font-weight: 600;
                    font-size: 1.54rem;
                    line-height: 85%;
                    color: var(--color-purple-light);
                }
            }
        }

        &__agree {
            margin-top: 1.71rem;
            display: flex;
            align-items: center;
            gap: 0.9rem;

            &__input {
                position: absolute;
                z-index: -1;
                opacity: 0;

                &__label {
                    content: '';
                    display: inline-block;
                    width: 1em;
                    height: 1em;
                    flex-shrink: 0;
                    flex-grow: 0;
                    border: 1px solid var(--color-white);
                    border-radius: 0%;
                    background-repeat: no-repeat;
                    background-position: center center;
                    background-size: 50% 50%;
                    cursor: pointer;
                }
            }

            &__el {
                display: flex;

                @media only screen and (max-width: 850px) {
                    flex-wrap: wrap;
                }

                &__text {
                    font-weight: 500;
                    font-size: 1.2rem;
                    line-height: 112%;
                    letter-spacing: 0.025em;

                    @media only screen and (max-width: 850px) {
                        white-space: nowrap;
                    }
                }

                &__link {
                    font-weight: 500;
                    font-size: 1.2rem;
                    line-height: 112%;
                    letter-spacing: 0.025em;
                    color: rgba(220, 180, 91, 1);

                    @media only screen and (max-width: 850px) {
                        white-space: nowrap;
                    }
                }
            }
        }

        &__buttons {
            margin-top: 4.3rem;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2.4rem;

            @media only screen and (max-width: 850px) {
                display: flex;
                flex-direction: column;
                gap: 1.4rem;
                margin-top: auto;
            }

            &__cancel {
                width: 100%;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 5px;
                border: 1px solid rgba(255, 255, 255, 1);
            }

            &__cancel,
            &__confirm {
                padding: 1rem 7.44rem;
                font-weight: 500;
                font-size: 1.71rem;
                line-height: 112%;
                letter-spacing: 0.025em;

                &:hover {
                    opacity: 0.8;
                }
            }
        }
    }
}
</style>