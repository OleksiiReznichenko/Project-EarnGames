<script setup lang="ts">
import { computed } from 'vue';
import InfoCard from '../../components/Reusable/profile/InfoCard.vue';
import { useStakingStore } from '@/stores/staking';
import { useBaseStore } from '@/stores/index';

const stakingStore = useStakingStore();
const baseStore = useBaseStore();

const positions = computed(() => stakingStore.getPositions('defi').map(item => ({ id: item.id, ...stakingStore.describePosition(item) })));

const close = (id: string): void => {
    baseStore.notifyResult('Staking', stakingStore.closePosition(id));
};
</script>

<template>
    <div class="page page-fix-staiking">
        <div class="inner-container" >
            <InfoCard v-for="item in positions" :key="item.id" :image="item.logo" :data="item.values" :name="item.name" @action="close(item.id)"/>
            <p v-if="!positions.length" class="demo-note">No flexible positions yet. <router-link to="/staking">Open staking</router-link></p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.page-fix-staiking {

    .inner-container {
        @include width-restriction;

        display: flex;
        flex-flow: column;
        gap: 2rem;
    }
}
</style>