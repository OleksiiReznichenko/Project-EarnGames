<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useCreativeStudioStore } from '@/stores/creativeStudio';
import { createOperationId } from '@/stores/wallet';
import { useBaseStore } from '@/stores/index';

const router = useRouter();
const studioStore = useCreativeStudioStore();
const baseStore = useBaseStore();
const { uploadDraft } = storeToRefs(studioStore);

// ONE PUBLICATION FOR ONE DRAFT
const operationId = ref(createOperationId('studio'));

// WITHOUT A NAME THE FIRST STEP IS SHOWN AGAIN
if (studioStore.getVideoError(uploadDraft.value.title)) router.replace({ name: 'upload' });

const goBack = (): void => {
    router.push({name: 'upload'})
}

const publish = (): void => {
    const result = studioStore.addVideo(operationId.value, uploadDraft.value);
    baseStore.notifyResult('Content', result);
    if (result.ok) router.push('/creativeStudio/myContent');
};
</script>

<template>
   <div class="page page-verification">
        <div class="inner-container">
            <span class="name">Step 2</span>
            <h1 class="title">Verification</h1>
            <p class="desc">Check the details. The content is added to your Creative Studio as a private draft. No files are uploaded and nothing is published outside this browser.</p>
            <div class="line"></div>
            <p class="desc--gray">{{ uploadDraft.type }}: {{ uploadDraft.title }}<br>{{ uploadDraft.description || 'No description' }}</p>
            <button type="button" @click="publish" class="button">Add to my content</button>
            <button type="button" @click="goBack" class="button button--back">Back</button>
        </div>
   </div>
</template>

<style lang="scss" scoped> 
.page-verification {
    .button--back {
        margin-top: 1.5rem;
        background: transparent;
        border: 1px solid rgba(255, 255, 255, .3);
    }

    background: #000000;
    min-height: 100vh;

    .inner-container {
        @include width-restriction;
        padding: 13.95rem 0 15.75rem;
        width: 45.97rem;

        @media (max-width: 850px) {
            padding: 22rem 0 5.63rem;
            min-height: 100vh;
            display: flex;
            flex-flow: column;
        }
    }
    .name {
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 140%;
        opacity: 0.8;
        
        @media only screen and (max-width: 850px) {
            font-size: 14px !important;
        }
    }
    .title {
        font-family: 'DELIRIUM';
        font-style: normal;
        font-weight: 400;
        font-size: 17.12rem;
        line-height: 140%;

        @media (max-width: 850px) {
            font-size: 13.52rem;
        }
    }
    .desc {
        margin-top: -3rem;
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 140%;

        @media only screen and (max-width: 850px) {
            margin-top: 0;
            font-size: 15px !important;
        }
    }
    .line {
        margin-top: 2.56rem;
        @media (max-width: 850px) {
            margin-top: 3.52rem;
        }
    }
    .desc--gray {
        margin-top: 2.56rem;
        opacity: 0.5;
        @media (max-width: 850px) {
            margin-top: 3.52rem;
        }

        @media only screen and (max-width: 850px) {
            font-size: 15px !important;
        }
    }
    .button {
        margin-top: 3.68rem;
        padding: 0.98rem 3.125rem;
        width: fit-content;
        background-color: rgba(144, 55, 214, 0.2);
        border-radius: 5px;
        border: 1px solid rgba(144, 55, 214, 0.47);
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;
        @media (max-width: 850px) {
            margin-top: auto;
            width: 100%;
            padding: 1.41rem 2.81rem;
        }

        @media only screen and (max-width: 850px) {
            font-size: 15px !important;
        }
    }
    .button:hover {
        background-color: color.adjust(rgba(144, 55, 214, 0.2), $lightness: 20%);
    }
}
</style>