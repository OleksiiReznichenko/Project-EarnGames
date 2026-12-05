<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useCoursesList } from '@/stores/courseList';

const courseList = useCoursesList();
const { draft } = storeToRefs(courseList);

// CHECK THE STEP BEFORE GOING FURTHER
const error = ref('');
const router = useRouter();

const goNext = (): void => {
    const message = courseList.getStepError(3);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'joinCourseFourth' });
};

</script>

<template>
    <div class="join">
        <div class="join__header">
            <h2 class="join__header__title join-title">Tell us about your purpose</h2>
            <span class="join__header__text join-text">We are trying to improve our courses and meet every student's needs</span>
        </div>
        <div class="join__search">
            <label for="course-purpose" class="join__search__title join-sub-title">Purpose</label>
            <input id="course-purpose" v-model="draft.purpose" type="text" maxlength="200" autocomplete="off" class="join__search__input join-input">
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="join__buttons">
            <router-link :to="{ name: 'joinCourseSecond' }" class="join__buttons__back back-button">Back</router-link>
            <button type="button" class="join__buttons__next next-button btn-purple" @click="goNext">Next</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.join {
    &__header {
        display: flex;
        flex-direction: column;
        margin-bottom: 5.1rem;
    }

    &__search {
        display: flex;
        flex-direction: column;

        &__input {
            margin-bottom: 1.71rem; 
        }
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 0.85rem;
    }
}
</style>
