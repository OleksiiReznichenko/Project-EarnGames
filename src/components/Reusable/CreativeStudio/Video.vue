<script setup lang="ts">
import { onMounted, ref, type PropType } from 'vue';
import type { StudioVideo } from '@/typing/demo';
import { useCreativeStudioStore } from '@/stores/creativeStudio';
import { useBaseStore } from '@/stores/index';
import posterImage from '@/assets/img/game/GamePageBanner.png';

const props = defineProps({
    video: {
        type: Object as PropType<StudioVideo>,
        required: true
    },
    // EDIT, HIDE AND REMOVE ACTIONS
    isEditable: {
        type: Boolean,
        default: false
    }
});

const studioStore = useCreativeStudioStore();
const baseStore = useBaseStore();

const info = ref<HTMLElement | null>(null);
const infoHeight = ref(0);
const isEditing = ref(false);
const isConfirming = ref(false);
const title = ref('');
const description = ref('');

onMounted(() => {
    infoHeight.value = info.value?.getBoundingClientRect().height ?? 0;
});

const formatDate = (date: string): string => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const edit = (): void => {
    title.value = props.video.title;
    description.value = props.video.description;
    isEditing.value = true;
};

const save = (): void => {
    const result = studioStore.updateVideo(props.video.id, { title: title.value.trim(), description: description.value.trim() });
    if (!result.ok) {
        baseStore.notify('Content', result.message, true);
        return;
    }
    isEditing.value = false;
};

const toggleAccess = (): void => {
    studioStore.updateVideo(props.video.id, { access: props.video.access === 'Public' ? 'Private' : 'Public' });
};

const remove = (): void => {
    if (!isConfirming.value) {
        isConfirming.value = true;
        return;
    }
    baseStore.notifyResult('Content', studioStore.removeVideo(props.video.id));
};
</script>

<template>
    <div class="creative-studio-video">
        <div class="left">
            <img class="video" :src="posterImage" alt="" />
            <div ref="info" class="video-info">
                <template v-if="!isEditing">
                    <h3 class="title">{{ props.video.title }}</h3>
                    <span class="desc">{{ props.video.description }}{{ props.video.access === 'Private' ? ', private' : '' }}</span>
                </template>
                <template v-else>
                    <label class="visually-hidden" :for="`title-${props.video.id}`">Title</label>
                    <input :id="`title-${props.video.id}`" v-model="title" class="edit-input title" maxlength="80" />
                    <label class="visually-hidden" :for="`description-${props.video.id}`">Description</label>
                    <input :id="`description-${props.video.id}`" v-model="description" class="edit-input desc" maxlength="120" />
                </template>
                <div class="actions mobile">
                    <div class="action">
                        <img class="action__img" src="@/assets/svg/eye.svg" alt="Views"/>
                        <span class="action__value">{{ props.video.views }}</span>
                    </div>
                    <div class="action">
                        <img class="action__img" src="@/assets/svg/commentCircle.svg" alt="Comments"/>
                        <span class="action__value">{{ props.video.comments }}</span>
                    </div>
                </div>
                <span class="time mobile">{{ formatDate(props.video.date) }}</span>
                <div v-if="props.isEditable" class="video-buttons">
                    <template v-if="isEditing">
                        <button type="button" class="video-button" @click="save">Save</button>
                        <button type="button" class="video-button" @click="isEditing = false">Cancel</button>
                    </template>
                    <template v-else>
                        <button type="button" class="video-button" @click="edit">Edit</button>
                        <button type="button" class="video-button" @click="toggleAccess">{{ props.video.access === 'Public' ? 'Make private' : 'Publish' }}</button>
                        <button type="button" class="video-button" @click="remove" @blur="isConfirming = false">{{ isConfirming ? 'Confirm removal' : 'Remove' }}</button>
                    </template>
                </div>
            </div>
        </div>
        <div class="right desktop">
            <div class="block">
                <h4 class="value">{{ formatDate(props.video.date) }}</h4>
                <span class="key">Upload date</span>
            </div>
            <div class="block">
                <h4 class="value">{{ props.video.views }}</h4>
                <span class="key">Views</span>
            </div>
            <div class="block">
                <h4 class="value">{{ props.video.comments }}</h4>
                <span class="key">Comments</span>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.video-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 1.2rem;
    margin-top: .6rem;
}

.video-button {
    font-size: 1.3rem;
    color: var(--color-purple-light);
    text-decoration: underline;

    @media (max-width: 850px) {
        font-size: 13px !important;
    }
}

.edit-input {
    width: 100%;
    max-width: 32rem;
    padding: .4rem .8rem;
    border-radius: 6px;
    color: white;
    background: rgba(255, 255, 255, .1);
}

.creative-studio-video {
    display: flex;
    flex-flow: row;
    justify-content: space-between;
    align-items: center;

    @media (max-width: 850px) {
        flex-flow: column;
        align-items: flex-start;
    }
    .video {
        border-radius: 5px 0px 0px 5px;
        width: 12.84rem;
        height: 7.71rem;

        @media (max-width: 850px) {
            width: 21rem;
            height: calc(1px * v-bind('infoHeight'));
        }
    }
    .left {
        display: flex;
        flex-flow: row;
        gap: 3.42rem;
        align-items: center;

        @media (max-width: 850px) {
            gap: 2.54rem;
            align-items: flex-start;
        }
    }
    .video-info {
        display: flex;
        flex-flow: column;
        gap: 0.43rem;
    }
    .title {
        font-weight: 500;
        font-size: 1.54rem;
        line-height: 140%;

        @media (max-width: 850px) {
            font-size: 2.53rem;
            line-height: 140%;
            font-weight: 600;
        }
    }
    .desc {
        color: #858585;
        font-weight: 400;
        font-size: 1.37rem;
        line-height: 140%;

        @media (max-width: 850px) {
            font-size: 2.25rem;
            line-height: 140%;
            color: white;
        }
    }
    .right {
        display: flex;
        flex-flow: row;
        gap: 12.84rem;
    }
    .block {
        display: flex;
        flex-flow: column;
        text-align: center;
        gap: 0.17rem;
    }
    .value {
        font-weight: 500;
        font-size: 1.54rem;
        line-height: 140%;
    }

    .key {
        font-weight: 400;
        font-size: 1.2rem;
        line-height: 140%;

        opacity: 0.5;
    }

    .actions {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 1.83rem;
        margin-top: 1rem;
    }
    .action {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 0.7rem;

    }
    .action__img {
        width: 2.81rem;
        height: 2.81rem;
        opacity: 0.5;
    }
    .action__value {
        font-weight: 400;
        font-size: 1.7rem;
        line-height: 140%;
        opacity: 0.5;
    }
    .time {
        margin-top: 1rem;
        font-weight: 400;
        font-size: 1.7rem;
        line-height: 140%;
        opacity: 0.5;
    }
}
</style>