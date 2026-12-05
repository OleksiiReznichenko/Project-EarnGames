<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { getProposalById } from '@/data/governance';
import { useGovernanceStore } from '@/stores/governance';
import { useBaseStore } from '@/stores/index';
import VoteButton from '@/components/Reusable/Governance/VoteButton.vue';
import bannerImage from '@/assets/img/Leaderboard/guild-bg.png';

const route = useRoute();
const governanceStore = useGovernanceStore();
const baseStore = useBaseStore();

// THE PROPOSAL FROM THE URL
const proposal = computed(() => getProposalById(route.params.id as string | undefined));
const votes = computed(() => proposal.value ? governanceStore.getOptions(proposal.value.id) : []);
const ownVote = computed(() => proposal.value ? governanceStore.getVote(proposal.value.id) : undefined);
const total = computed(() => proposal.value ? governanceStore.getTotal(proposal.value.id) : 0);

const confirm = (): void => {
    if (!proposal.value) return;
    baseStore.notifyResult('Governance', governanceStore.vote(proposal.value.id, governanceStore.selected[proposal.value.id]));
};
</script>

<template>
   <div class="page page-vote">
        <div v-if="proposal" class="inner-container">
            <img class="img" :src="bannerImage" alt=""/>
            <div class="container">
                <span class="name">{{ proposal.closed ? `Closed ${proposal.closed}` : 'Voting' }}</span>
                <h1 class="title">{{ proposal.title }}</h1>
                <p class="desc">{{ proposal.description }}</p>
                <p v-for="(text, index) in proposal.details" :key="index" class="text" :class="`text-${index + 1}`">{{ text }}</p>
                <div class="voting" role="radiogroup" :aria-label="proposal.title">
                    <VoteButton v-for="item in votes" :key="item.id" :data="item" :proposal-id="proposal.id" :is-locked="!!ownVote || !!proposal.closed"/>
                </div>
                <p class="demo-note voting-note">{{ total }} votes in this fictional poll{{ ownVote ? ', including yours.' : '.' }}</p>
                <button v-if="!ownVote && !proposal.closed" type="button" class="button btn-purple" @click="confirm">Confirm vote</button>
                <router-link to="/governance" class="button back">Back to governance</router-link>
            </div>
        </div>
        <div v-else class="inner-container">
            <h1 class="title">This vote does not exist</h1>
            <router-link to="/governance" class="button btn-purple">Back to governance</router-link>
        </div>
   </div>
</template>

<style lang="scss" scoped>
.page-vote {
    .voting {
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
        margin-top: 4rem;
        max-width: 60rem;
    }

    .voting-note {
        margin-top: 1.5rem;
    }

    .button {
        display: inline-block;
        margin-top: 3rem;
        margin-right: 2rem;
    }

    .back {
        padding: .9rem 2.4rem;
        border-radius: .9rem;
        background-color: rgba(255, 255, 255, .1);
    }

    min-height: 100vh;
    min-width: 100vw;
    background: linear-gradient(254.49deg, #231161 -31.18%, #0B0813 58.22%), #000000;

    .inner-container {
        @include width-restriction;
        padding: 0 17.98rem 10rem 6.42rem;

        display: flex;
        flex-flow: row;
        gap: 15.41rem;

        @media (max-width: 850px) {
            padding: 8.72rem 0 5.63rem;
            flex-flow: column;
            gap: 3.8rem;
        }
    }
    .img {
        width: 37.5%;
        aspect-ratio: 720/970;

        @media (max-width: 850px) {
            width: 100%;
        }
    }
    .container {
        display: flex;
        flex-flow: column;
        margin-top: 16.58rem;

        @media (max-width: 850px) {
            margin-top: 0;
        }
    }
    .name {
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 1.8rem;
        opacity: 0.5;

        @media (max-width: 850px) {
            line-height: 2.4rem;
        }

        @media only screen and (max-width: 850px) {
            font-size: 13px !important;
        }
    }
    .title {
        margin-top: 0.86rem;
        font-weight: 700;
        font-size: 5.48rem;
        line-height: 108.5%;

        @media (max-width: 850px) {
            margin-top: 0.7rem;
            line-height: 108.5%;
        }

        @media only screen and (max-width: 850px) {
            font-size: 31px !important;
        }
    }
    .desc {
        margin-top: 1.71rem;
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 140%;
        opacity: 0.6;

        @media (max-width: 850px) {
            margin-top: 1.41rem;
        }

        @media only screen and (max-width: 850px) {
            font-size: 15px !important;
        }
    }
    .text {
        margin-top: 4.28rem;
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 140%;

        @media only screen and (max-width: 850px) {
            font-size: 15px !important;
            margin-top: 2.8rem;
        }
    }
}
</style>