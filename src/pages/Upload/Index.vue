<script setup lang="ts">
import FileUploader from '@/components/Reusable/Upload/FileUploader.vue';
import Select from '@/components/Reusable/Upload/Select.vue';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useCreativeStudioStore } from '@/stores/creativeStudio';

const router = useRouter();
const studioStore = useCreativeStudioStore();
const { uploadDraft } = storeToRefs(studioStore);

const isSteam = computed(() => uploadDraft.value.type === 'Stream');
const error = ref('');

const setType = (value: string): void => {
    uploadDraft.value.type = value === 'Stream' ? 'Stream' : 'Video';
};

const toVerification = () => {
    const message = studioStore.getVideoError(uploadDraft.value.title);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'verification' })
}
</script>

<template>
    <div class="page page-upload">
        <div class="inner-container">
            <span class="name">Step 1</span>
            <h1 class="title">content Uploading</h1>
            <div class="main">
                <div class="block">
                    <FileUploader class="item upload" type="Image">
                        <div class="image">
                            <img class="upload__img" src="@/assets/svg/Upload/img.svg" alt="" />
                            <span class="upload__text">Drop a cover image</span>
                        </div>
                    </FileUploader>
                    <FileUploader class="item upload" type="Video" v-if="!isSteam">
                        <div class="video">
                            <img class="upload__img" src="@/assets/svg/Upload/video.svg" alt="" />
                            <span class="upload__text">Drop a video here or click to choose one. It is only previewed in your browser and never uploaded.</span>
                        </div>
                    </FileUploader>
                </div>
                <div class="block block--second">
                    <div class="item">
                        <label for="upload-name" class="main__name">Name</label>
                        <input id="upload-name" v-model="uploadDraft.title" class="input" maxlength="80" />
                    </div>
                    <div class="item">
                        <span class="main__name">Content type</span>
                        <Select :options="['Video', 'Stream']" label="Content type" @select="setType"></Select>
                    </div>
                </div>
                <div class="block">
                    <div class="item">
                        <label for="upload-description" class="main__name">Description</label>
                        <textarea id="upload-description" v-model="uploadDraft.description" class="input textarea" placeholder="You can write something" maxlength="300"></textarea>
                    </div>
                </div>
                <div class="block" v-if="isSteam">
                    <div class="item">
                        <span class="main__name">Streaming key</span>
                        <input class="input" value="Created by the streaming service, not used in the demo" aria-label="Streaming key" readonly />
                    </div>
                    <div class="item">
                        <span class="main__name">Server URL</span>
                        <input class="input" value="Not used in the demo" aria-label="Server URL" readonly />
                    </div>
                </div>
                <div class="block" v-if="isSteam">
                    <div class="item">
                        <span class="main__name">Stream delay</span>
                        <Select :options="['Default', 'Low', 'Minimal']" label="Stream delay"></Select>
                    </div>
                    <div class="item">
                        <span class="main__name">Platform</span>
                        <Select :options="['Earn Games', 'External platform']" label="Platform"></Select>
                    </div>
                </div>
                <p v-if="error" class="form-error" role="alert">{{ error }}</p>
                <button type="button" class="button" @click="toVerification">Next step</button>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.page-upload {
    background-color: #000000;
    min-height: 100vh;

    .inner-container {
        padding: 6.61rem 32rem 9.76rem;
        @include width-restriction;

        @media (max-width: 1300px) {
            padding: 6.61rem 20rem 9.76rem;
        }

        @media (max-width: 850px) {
            padding: 9.72rem 0 7.6rem;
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
        font-weight: 400;
        font-size: 8.22rem;
        line-height: 140%;

        @media (max-width: 850px) {
            font-size: 6.76rem;
        }
    }

    .upload {
        width: 100%;
        height: 22.26rem;
        backdrop-filter: blur(8px);
        /* Note: backdrop-filter has minimal browser support */

        border-radius: 15px;
    }

    .image {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);

        display: flex;
        flex-flow: column;
        align-items: center;
        gap: 1.28rem;

        @media (max-width: 850px) {
            gap: 1.83rem;
        }
    }

    .upload__img {
        width: 3.94rem;
        height: 3.94rem;

        @media (max-width: 850px) {
            width: 6.48rem;
            height: 6.48rem;
        }
    }

    .upload__text {
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 140%;
        opacity: 0.8;
        text-align: center;

        @media (max-width: 850px) {
            font-size: 2rem;
        }

        @media only screen and (max-width: 850px) {
            font-size: 13px !important;
        }
    }

    .video {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        flex-flow: column;
        align-items: center;
        gap: 1.28rem;

        @media (max-width: 850px) {
            gap: 1.83rem;
        }
    }

    .main {
        display: flex;
        flex-flow: column;
        gap: 2.56rem;
        width: 100%;

        @media (max-width: 850px) {
            gap: 2.81rem;
        }
    }

    .block {
        display: flex;
        flex-flow: row;
        gap: 2.56rem;
        width: 100%;

        @media (max-width: 850px) {
            flex-flow: column;
            gap: 2.81rem;
        }
    }

    .block--second {
        @media (max-width: 850px) {
            margin-top: 0.7rem;
        }
    }

    .item {
        display: flex;
        flex-flow: column;
        align-items: flex-start;
        gap: 1.28rem;
        width: 100%;

        @media (max-width: 850px) {
            gap: 1.41rem;
        }
    }

    .main__name {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;

        @media only screen and (max-width: 850px) {
            font-size: 15px !important;
        }
    }

    .input {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 15px;
        padding: 1.62rem 2.56rem;
        width: 100%;
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;

        @media (max-width: 850px) {
            padding: 1.83rem 2.81rem;
        }

        @media only screen and (max-width: 850px) {
            font-size: 15px !important;
        }
    }

    .input::placeholder {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;
        opacity: 0.6;

        @media (max-width: 850px) {
            font-size: 2.25rem;
        }
    }

    .textarea {
        height: 8.56rem;
        padding: 2.14rem 2.56rem;

        @media (max-width: 850px) {
            height: 10.28rem;
            padding: 1.83rem 2.81rem;
        }
    }

    .input--password {
        display: flex;
        flex-flow: row;
        align-items: center;
        justify-content: space-between;
        gap: 2.56rem;
    }
    .input-password--text{
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;
        opacity: 0.6;
        width: 100%;
        @media (max-width: 850px) {
            font-size: 2.25rem;
        }
    }

    .password-icon {
        width: 1.85rem;
        height: 1.54rem;

        @media (max-width: 850px) {
            widows: 2.14rem;
            height: 1.82rem;
        }
    }

    .button {
        margin-top: 3.09rem;
        padding: 0.98rem 3.125rem;
        width: fit-content;
        background-color: rgba(144, 55, 214, 0.2);
        border-radius: 5px;
        border: 1px solid rgba(144, 55, 214, 0.47);
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;

        @media (max-width: 850px) {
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