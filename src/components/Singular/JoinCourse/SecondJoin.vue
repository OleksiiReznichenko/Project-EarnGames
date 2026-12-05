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
    const message = courseList.getStepError(2);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'joinCourseThird' });
};

</script>

<template>
    <div class="join">
        <div class="join__header">
            <h2 class="join__header__title join-title">Personal Details</h2>
            <span class="join__header__text join-text">Tell us a little about yourself. Any fictional answers are fine, nothing leaves your browser.</span>
        </div>
        <div class="join__search">
            <label for="course-name" class="join__search__title join-sub-title">Name</label>
            <input id="course-name" v-model="draft.name" type="text" maxlength="40" autocomplete="off" class="join__search__input join-input">
        </div>
        <div class="join__search">
            <label for="course-age" class="join__search__title join-sub-title">Age</label>
            <input id="course-age" v-model="draft.age" type="text" inputmode="numeric" maxlength="3" autocomplete="off" class="join__search__input join-input">
        </div>
        <div class="join__search">
            <label for="course-occupation" class="join__search__title join-sub-title">Occupation</label>
            <input id="course-occupation" v-model="draft.occupation" type="text" maxlength="60" autocomplete="off" class="join__search__input join-input">
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="join__buttons">
            <router-link :to="{ name: 'joinCourseFirst' }" class="join__buttons__back back-button">Back</router-link>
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
        margin-top: 1.71rem;
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 3.42rem;
    }
}
</style>
