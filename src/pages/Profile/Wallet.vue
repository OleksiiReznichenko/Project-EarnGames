<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import Balance from '@/components/Singular/profile/Balance.vue';
import WalletNav from '@/components/Reusable/profile/WalletNav.vue';
import NFTCard from '@/components/Reusable/NFTCard.vue';
import Table from '@/components/Reusable/profile/Table.vue';
import ProjectCard from '@/components/Reusable/profile/ProjectCard.vue';
import { useProfileStore } from '@/stores/profile';
import { useStakingStore } from '@/stores/staking';
import { useNFTStore } from '@/stores/nft';
import { useLaunchpadStore } from '@/stores/launchpad';
import { useBaseStore } from '@/stores/index';

const profileStore = useProfileStore();
const { walletNavigation } = storeToRefs(profileStore);
const stakingStore = useStakingStore();
const baseStore = useBaseStore();
const { owned } = storeToRefs(useNFTStore());
const { applications } = storeToRefs(useLaunchpadStore());

const activeTab = computed(() => profileStore.getActiveTab());

// POSITIONS OF THE CHOSEN STAKING TYPE
const positions = computed(() => stakingStore.getPositions(activeTab.value === 'DeFi Staking' ? 'defi' : 'fix')
    .map(item => ({ id: item.id, ...stakingStore.describePosition(item) })));

const headers = computed(() => ['Token', ...(positions.value[0]?.values ?? stakingStore.describePosition({ id: '', tokenId: 'woo', plan: 'fix', amount: 1, term: 30, date: 0, status: 'active' }).values).map(item => item.key)]);
const data = computed(() => positions.value.map(item => [item.name, ...item.values.map(value => value.value)]));
const images = computed(() => positions.value.map(item => item.logo));

const close = (row: number): void => {
    const position = positions.value[row];
    if (position) baseStore.notifyResult('Staking', stakingStore.closePosition(position.id));
};
</script>

<template>
    <div class="page page-wallet">
        <h2 class="page-wallet__block-title">My wallet</h2>
        <div class="page-wallet__line mobile"></div>
        <Balance class="page-wallet__balance-card" />
        <router-link to="/deposit" class="page-wallet__history">Deposits, withdrawals and transactions</router-link>
        <div class="page-wallet__navs">
            <WalletNav 
                v-for="nav in walletNavigation"
                :key="nav.to"
                :name="nav.name" 
                :to="nav.to"
                :active="nav.active"
                class="page-wallet__nav"/>
        </div>
        <div class="page-wallet__dynamic desktop" >
            <Table v-if="activeTab === 'Fix Staking' || activeTab === 'DeFi Staking'" 
                :headers="headers" :data="data" :images="images" @action="close"></Table>
            <template v-if="activeTab === 'Launchpad'">
                <ProjectCard v-for="item in applications" :key="item.project.id" :project="item.project" :funds="item.data.amount"></ProjectCard>
                <p v-if="!applications.length" class="demo-note">You have not joined any project yet. <router-link to="/Launchpad">Open Launchpad</router-link></p>
            </template>
        </div>
        <h2 class="page-wallet__block-title page-wallet__block-title--next">My collection</h2>
        <div class="page-wallet__line mobile"></div>
        <div class="page-wallet__nft-list">
            <NFTCard v-for="item in owned" :key="item.nft.id" :nft="item.nft"/>
        </div>
        <p v-if="!owned.length" class="demo-note">Your collection is empty. <router-link to="/NFTMarket">Visit the NFT Market</router-link></p>
    </div>
</template>

<style lang="scss" scoped>
.page-wallet {
    &__history {
        display: inline-block;
        margin-top: 2rem;
        color: var(--color-purple-light);
        text-decoration: underline;
    }
    padding: 0 0 10rem;
    &__block-title {
        font-weight: 600;
        font-size: 2.81rem;
        line-height: 3.38rem;

        @media (min-width: 850px) {
            font-size: 5.48rem;
            line-height: 6.68rem;
        }
    }
    &__block-title--next {
        margin-top: 7.75rem;
        @media (min-width: 850px) {
            margin-top: 7.7rem;
        }
    }
    &__line {
        margin-top: 1.41rem;
        border-top: 1px solid rgba(242, 242, 242, 0.2);
    }
    &__balance-card {
        margin-top: 2.11rem;

        @media (min-width: 850px) {
            margin-top: 3.77rem;
        }
    }
    &__navs {
        margin-top: 2.81rem;

        display: flex;
        flex-flow: column;
        gap: 2.11rem;

        @media (min-width: 850px) {
            flex-flow: row;
            gap: 2.57rem;
        }
    }
    &__dynamic {
        margin-top: 5.63rem;
    }
    &__nft-list {
        margin-top: 2.81rem;
        display: grid;
        grid-template-columns: repeat(2,1fr);
        grid-gap: 2.11rem;

        @media (max-width: 400px) {
            grid-template-columns: repeat(1 ,1fr);
        }
        @media (min-width: 850px) {
            margin-top: 3.42rem;
        }
        @media (min-width: 900px) {
            grid-template-columns: repeat(3,1fr);
        }
        @media (min-width: 1200px) {
            grid-template-columns: repeat(4,1fr);
        }
    }
}
</style>