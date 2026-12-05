<script setup lang="ts">
const props = defineProps({
    name: {
        type: String,
        required: true
    },
    isInput: {
        type: Boolean,
        default: true
    }
})

const model = defineModel<string>({ default: '' });
const id = `studio-${props.name.toLowerCase().replace(/\s+/g, '-')}`;
</script>

<template>
    <div class="creative-studio-input">
        <label class="label" :for="id">{{name}}</label>
        <input v-if="isInput" :id="id" v-model="model" class="input" maxlength="60"/>
        <textarea v-if="!isInput" :id="id" v-model="model" class="input textarea" placeholder="You can write something" maxlength="300"></textarea>
    </div>
</template>

<style lang="scss" scoped>
.creative-studio-input {
    display: flex;
    flex-flow: column;
    align-items: left;
    gap: 1.28rem;
    width: 100%;

    @media (max-width: 850px) {
        gap: 1.41rem;
    }

    .label {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;

        @media (max-width: 850px) {
            font-size: 2.25rem;
        }
    }
    .input {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 15px;
        padding: 1.62rem 2.56rem;

        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;
        opacity: 0.6;

        @media (max-width: 850px) {
            padding: 1.83rem 4.22rem;
            font-size: 2.25rem;
        }
    }
    .textarea {
        padding: 2.14rem 2.56rem;
        height: 8.56rem;

        @media (max-width: 850px) {
            padding: 1.83rem 4.22rem;
            height: 11.26rem;
        }
    }
}
</style>