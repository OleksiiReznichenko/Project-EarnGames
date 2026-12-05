<script setup lang="ts">
import { onUnmounted, ref } from 'vue';

const props = defineProps({
    type: {
        type: String,
        required: true
    }
});

// PREVIEW STAYS IN THIS BROWSER, THE FILE IS NEVER UPLOADED
const src = ref<string | null>(null);
const isDragging = ref(false);

const showPreview = (file: File | undefined): void => {
    if (!file) return;
    if (src.value) URL.revokeObjectURL(src.value);
    src.value = URL.createObjectURL(file);
};

const handleDrop = ($event: DragEvent): void => {
    isDragging.value = false;
    showPreview($event.dataTransfer?.files[0]);
}

const handleChange = ($event: Event): void => {
    showPreview(($event.target as HTMLInputElement).files?.[0]);
};

const handleDragenter = (): void => {
    isDragging.value = true;
};

const handleDragleave = (): void => {
    isDragging.value = false;
}

onUnmounted(() => {
    if (src.value) URL.revokeObjectURL(src.value);
});
</script>

<template>
   <div v-bind="$attrs" 
        class="file-uploader" 
        :class="{'dragging': isDragging}"
        @drop.prevent="handleDrop" 
        @dragover.prevent
        @dragenter.prevent="handleDragenter"
        @dragleave.prevent="handleDragleave"
        >
        <input v-if="props.type === 'Image'" class="input" type="file" accept="image/*" aria-label="Choose a cover image, preview only" @change="handleChange">
        <input v-if="props.type === 'Video'" class="input" type="file" accept="video/mp4, video/quicktime" aria-label="Choose a video, preview only" @change="handleChange">
        <slot></slot>
        <img v-if="props.type === 'Image' && src" class='image' :src="src" alt="Cover preview" />
        <video v-if="props.type === 'Video'  && src" class='image' :src="src" muted></video>
   </div>
</template>

<style lang="scss" scoped> 
.file-uploader {
    display: block;
    width: 100%;
    height: 100%;
    position: relative;
    cursor: pointer;
    background: rgba(217, 217, 217, 0.1);
    border-radius: 15px;
    .input {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        z-index: 10;
        cursor: pointer;
    }
    .image {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 15px;
    }
}
.dragging {
    background-color: color.adjust(rgba(217, 217, 217, 0.1), $lightness: 80%)
}
</style>