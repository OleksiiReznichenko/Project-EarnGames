<script setup lang="ts">
import type { PropType } from 'vue';

const props = defineProps({
    headers: {
        type: Array as PropType<string[]>,
        required: true
    },
    data: {
        type: Array as PropType<string[][]>,
        required: true
    },
    // ICON OF THE FIRST CELL OF EVERY ROW
    images: {
        type: Array as PropType<string[]>,
        default: () => []
    }
})

const emit = defineEmits<{ (e: 'action', row: number): void }>();
</script>

<template>
    <table class="wallet-table">
        <tr class="wallet-table__row wallet-table__header">
            <th 
                class="wallet-table__item wallet-table__title" 
                v-for="(name, index) in headers"
                :key="index"
                scope="col"
                :class="index === 0 ? 'wallet-table__item--first' : ''"
                >
                {{name}}
            </th>
        </tr>
        <tr class="wallet-table__row wallet-table__data" v-for="(array, row) in data" :key="row">
            <td 
                class="wallet-table__item" 
                v-for="(item, index) in array"
                :key="index"
                :class="[index === 0 ? 'wallet-table__item--first' : '', item === 'Close' ? 'wallet-table__item--operation' : '']"
                >
                <img class="wallet-table__img" v-if="(index === 0 && props.images[row])" :src="props.images[row]" alt=""/>
                <button v-if="item === 'Close'" type="button" class="wallet-table__action" @click="emit('action', row)">{{item}}</button>
                <span v-else>{{item}}</span>
            </td>
        </tr>
        <tr v-if="!data.length" class="wallet-table__row wallet-table__data">
            <td class="wallet-table__item wallet-table__item--first" :colspan="headers.length">
                <span>No positions yet. <router-link to="/staking" class="wallet-table__link">Open staking</router-link></span>
            </td>
        </tr>
    </table>
</template>

<style lang="scss" scoped>
.wallet-table__action {
    color: inherit;
    font: inherit;
    text-decoration: underline;
}

.wallet-table__link {
    color: var(--color-purple-light);
    text-decoration: underline;
}

.wallet-table {
    width:100%;
    border-collapse: collapse;
    &__row {
        border-bottom: 1px solid rgba(242, 242, 242, 0.3);
        text-align: right;
    }
    &__item {
        padding: 3.52rem 0;
        font-weight: 500;
        font-size: 1.37rem;
        line-height: 1.63rem;
    }
    &__item--first {
        text-align: left;
        display: flex;
        flex-flow: row;
        gap: 1.28rem;
        align-items: center;
    }
    &__item--operation {
        color: var(--color-yellow);
    }
    &__title {
        font-weight: 400;
    }
}
</style>