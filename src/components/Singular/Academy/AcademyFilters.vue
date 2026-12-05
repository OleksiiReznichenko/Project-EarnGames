<script setup lang="ts">
const props = defineProps<{ active: string }>();
const emit = defineEmits<{ (e: 'select', name: string): void }>();

// FILTERS DATA
const data = ['All', 'Web 3.0', 'Gamer', 'Creator', 'Trader'];
</script>

<template>
    <div class="filters">
        <div class="filters">
            <button type="button" class="filters__el btn" v-for="item in data" :key="item" :class="{ active: item === props.active }"
                :aria-pressed="item === props.active" @click="emit('select', item)">
                {{ item }}</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.filters {
    display: flex;
    flex-direction: column;
    gap: 2.6rem;

    @media only screen and (max-width: 850px) {
        flex-direction: row;
        overflow-x: scroll;
        white-space: nowrap;
        align-items: center;
        padding: 2rem 0;
    }

    &__el {
        align-self: flex-start;
        padding: 0.86rem 2.15rem;
        background: linear-gradient(90.33deg, rgba(255, 255, 255, 0.094) 0.24%, rgba(240, 237, 247, 0.049) 94.13%);
        backdrop-filter: blur(4.5px);
        border-radius: 87px;
        font-weight: 500;
        font-size: 1.4rem;
        line-height: 85%;
        border: 1px solid rgba(255, 255, 255, 0.37);

        @media only screen and (max-width: 850px) {
            padding: 1rem 3rem;
            font-size: 15px !important;

            &:first-child {
                margin-left: 2.6rem;
            }

            &:last-child {
                margin-right: 2.6rem;
            }
        }

        &:hover {
            opacity: 0.8;
        }

        &.active {
            background: rgba(144, 55, 214, 0.5);
            backdrop-filter: blur(4.5px);
        }
    }
}
</style>