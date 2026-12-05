<script setup lang="ts">
import { computed } from 'vue';
import NFTCard from '@/components/Reusable/NFTCard.vue';
import { marketNFTs } from '@/data/nfts';

// THE MOST TRADED ITEMS FIRST
const items = computed(() => [...marketNFTs].sort((a, b) => b.lastSale - a.lastSale));
</script>

<template>
    <div class="nft">
        <NFTCard v-for="item in items" :key="item.id" :nft="item" />
    </div>
</template>

<style lang="scss" scoped>
.nft {
    display: grid;
    gap: 2.6rem;
    grid-template-columns: repeat(4, 1fr);

    @media only screen and (max-width: 850px) {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
    }
}
</style>