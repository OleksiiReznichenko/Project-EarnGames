<script setup lang="ts">
import Table from '@/components/Reusable/Staking/Table.vue';
import Item from '@/components/Reusable/Staking/Item.vue';
import { stakingTokens } from '@/data/staking';


</script>

<template>
    <div class="page defi-staking">
        <Table class="desktop"/>
        <div class="list mobile">
            <Item v-for="token in stakingTokens" :key="token.id" :token="token" />
        </div>
    </div>
</template>

<style lang="scss" scoped> 
.defi-staking {
    .list {
        display: grid;
        grid-template-columns: 1fr;
        grid-gap: 2.11rem;
    }
}
</style>