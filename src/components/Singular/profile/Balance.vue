<script setup lang="ts">
import { computed, ref } from 'vue';
import { useWalletStore } from '@/stores/wallet';
import { DEMO_ETH_RATE } from '@/data/nfts';

const walletStore = useWalletStore();

// HIDE THE BALANCE WITH THE EYE BUTTON
const isHidden = ref(false);
const ethValue = computed(() => (walletStore.balance / DEMO_ETH_RATE).toFixed(4));
</script>

<template>
    <div class="my-balance">
        <div class="my-balance__info">
            <button type="button" class="my-balance__eye" :aria-label="isHidden ? 'Show balance' : 'Hide balance'" :aria-pressed="isHidden" @click="isHidden = !isHidden">
                <img class="my-balance__img" src="@/assets/svg/eye.svg" alt="" />
            </button>
            <span class="my-balance__total">Demo balance</span>
        </div>
        <div class="my-balance__main">
            <div class="my-balance__money">
                <span class="my-balance__crypto">{{ isHidden ? '$ ****' : `$ ${walletStore.balanceText}` }}</span>
                <span class="my-balance__currency">{{ isHidden ? '' : `≈ ${ethValue} ETH` }}</span>
            </div>
            <RouterLink :to="{name: 'donate'}" class="my-balance__button">Donate</RouterLink>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.my-balance__eye {
    display: flex;
}

.my-balance {
    background: linear-gradient(90.71deg, rgba(255, 255, 255, 0.094) 0.51%, rgba(240, 237, 247, 0.049) 116.99%);
    backdrop-filter: blur(40px);
    /* Note: backdrop-filter has minimal browser support */

    border-radius: 15px;

    width: 100%;
    padding: 5.2rem 2.81rem 3.66rem;

    border: 1px solid rgba(255, 255, 255, 0.2);

    @media (min-width: 850px) {
        padding: 3.51rem 6.85rem 4.7rem 4.28rem ;
    }

    &__info {
        display: flex;
        flex-flow: row;
        gap: 1.41rem;
        align-items: center;

        @media (min-width: 850px) {
            gap: 1.11rem;
        }
    }
    &__img {
        width: 2.81rem;
        height: 2.81rem;

        @media (min-width: 850px) {
            width: 1.85rem;
            height: 1.54rem;
        }
    }
    &__total {
        font-weight: 400;
        font-size: 2.53rem;
        line-height: 140%;

        @media (min-width: 850px) {
            font-size: 1.54rem;
        }
    }
    &__main {
        margin-top: 1rem;
        display: flex;
        flex-flow: column;
        gap: 4.93rem;
        @media (min-width: 850px) {
            flex-flow: row;
            gap: 0;
            justify-content: space-between;
            align-items: center;
        }
    }
    &__money {
        display: flex;
        flex-flow: column;
        gap: 0.28rem;

        @media (min-width: 850px) {
            flex-flow: row;
            align-items: center;
            gap: 0.7rem;
        }
    }
    &__crypto {
        font-weight: 400;
        font-size: 3.38rem;
        line-height: 140%;

        @media (min-width: 850px) {
            font-size: 2.74rem;
        }
    }
    &__currency {
        font-weight: 400;
        font-size: 2.53rem;
        line-height: 140%;

        color: rgba(242, 242, 242, 0.5);

        @media (min-width: 850px) {
            font-size: 2.74rem;
        }
    }
    &__button {
        min-width: 100px;
        padding: 1.41rem;
        background: linear-gradient(90.71deg, rgba(255, 255, 255, 0.094) 0.51%, rgba(240, 237, 247, 0.049) 116.99%);
        backdrop-filter: blur(40px);
        /* Note: backdrop-filter has minimal browser support */

        border-radius: 7px;

        font-weight: 400;
        font-size: 2.81rem;
        line-height: 140%;
        width: 100%;

        text-align: center;

        @media (min-width: 850px) {
            padding: 0.94rem 4.62rem;
            font-size: 1.71rem;
            width: auto;
        }

    }
    &__button:hover {
        filter: brightness(75%);
    }
}
</style>