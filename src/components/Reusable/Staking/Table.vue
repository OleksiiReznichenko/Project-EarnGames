<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { formatMoney } from '@/services/demo/money';
import { formatRate, stakingTokens } from '@/data/staking';
import { useStakingStore } from '@/stores/staking';

const stakingStore = useStakingStore();
const { activePlan } = storeToRefs(stakingStore);
</script>

<template>
    <table class="table-staking">
        <tr class="row header">
            <th class="key key--first" scope="col">Token</th>
            <th class="key" scope="col">Illustrative APR</th>
            <th class="key" scope="col">Day</th>
            <th class="key" scope="col">Minimal amount</th>
            <th><span class="visually-hidden">Action</span></th>
        </tr>
        <tr class="row" v-for="(token, index) in stakingTokens" :key="token.id">
            <td class="value value--first" :class="{ 'row--first': index === 0 }">
                <div class="value--first-content">
                    <img class="img" :src="token.logo" alt="" />
                    <h2 class="name">{{ token.name }}</h2> 
                </div>
            </td>
            <td class="value value--second" :class="{ 'row--first': index === 0 }">{{ formatRate(token.apr[activePlan]) }}</td>
            <td class="value row--first">
                <div class="value--third--content">
                    <span v-if="activePlan === 'defi'" class="value--day">flexible locking</span>
                    <template v-else>
                        <span v-for="(term, termIndex) in token.terms" :key="term" class="value--day" :class="{ 'value--day--special': termIndex === token.terms.length - 1 }">{{ term }}</span>
                    </template>
                </div>
            </td>
            <td class="value" :class="{ 'row--first': index === 0 }">$ {{ formatMoney(token.min) }}</td>
            <td class="value value--last" :class="{ 'row--first': index === 0 }">
                <button v-if="activePlan === 'fix'" type="button" class="value--subscribe" @click="stakingStore.openModal(token.id)">Subscribe</button>
                <button v-else type="button" class="value--active" @click="stakingStore.openModal(token.id)">Add to active</button>
            </td>
        </tr>
    </table>
</template>

<style lang="scss" scoped> 
.table-staking {
    border-collapse: collapse;
    width: 100%;

    td:last-child {
        width: 100%;
    }
    .header {
        border-bottom: 1px solid white;
    }
    .row--first {
        margin-top: 1.28rem;
    }
    .key {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 24px;
        padding-bottom: 0.94rem;
        width: 19.5rem;
        white-space: nowrap;
    }
    .key--first {
        text-align: left;
    }
    .value {
        font-weight: 400;
        font-size: 1.71rem;
        line-height: 2rem;
        padding: 0.85rem 8.5rem;
        text-align: center;
        white-space: nowrap;

        @media (max-width: 1200px) {
            padding: 0.85rem 5rem;
        }
    }
    .value--first {
        text-align: left;
        padding-left: 0;
    }
    .value--first-content {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 1.28rem;
    }
    .value--second {
        color: var(--color-green);
    }
    .value--third--content {
        display: flex;
        flex-flow: row;
        gap: 1.28rem;
    }
    .value--day {
        background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
        // backdrop-filter: blur(8px);

        border-radius: 8px;
        padding: 0.68rem 1.54rem;
        border: 1px solid rgba(255, 255, 255, 0.37);
    }
    .value--day--special {
        background: linear-gradient(90.33deg, rgba(253, 253, 253, 0.1) 0.24%, rgba(143, 0, 255, 0.1) 0.25%, rgba(143, 0, 255, 0.049) 94.13%);
        // backdrop-filter: blur(8px);

        border-radius: 8px;
        border: 1px solid rgba(144, 55, 214, 1);
    }
    .value--last {
        text-align: right;
        padding-right: 0;
    }
    .value--subscribe {
        padding: 0.98rem 2.78rem;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 5px;

        font-weight: 500;
        font-size: 1.71rem;
        line-height: 112%;
        letter-spacing: 0.025em;
    }
    .value--subscribe:hover {
        filter: brightness(75%);
    }
    .value--active {
        padding: 0.98rem 2.95rem;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 5px;
        border: 1px solid rgba(255, 255, 255, 1);

        font-weight: 500;
        font-size: 1.71rem;
        line-height: 112%;
        letter-spacing: 0.025em;
    }
    .value--active:hover  {
        filter: brightness(75%);
    }
    .img {
        width: 3.85rem;
        height: 3.85rem;
    }

}
</style>