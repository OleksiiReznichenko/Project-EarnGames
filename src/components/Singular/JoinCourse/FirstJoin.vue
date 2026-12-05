<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCoursesList } from '@/stores/courseList';
import { formatMoney } from '@/services/demo/money';

// ALL COURSE DATA
const courseList = useCoursesList();

// GET COURSE NAME FROM INPUT
const courseName = ref('');

// CHECK THE STEP BEFORE GOING FURTHER
const error = ref('');
const router = useRouter();

const goNext = (): void => {
    const message = courseList.getStepError(1);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'joinCourseSecond' });
};

// CHOOSE COURSE HANDLER
const handleChooseCourse = (id: string): void => {
    courseList.setIsChoosen(id);
    error.value = '';
}
</script>

<template>
    <div class="join">
        <div class="join__header">
            <h2 class="join__header__title join-title">Let's start with the course</h2>
            <span class="join__header__text join-text">Choose the course you want to take</span>
        </div>
        <div class="join__search">
            <label for="course-search" class="join__search__title join-sub-title">Search</label>
            <input id="course-search" v-model="courseName" type="text" class="join__search__input join-input" placeholder="Enter the course name">
        </div>
        <div class="join__guild-list">
            <span class="join__guild-list__title join-sub-title">Course</span>
            <div class="join__guild-list__box" role="radiogroup" aria-label="Course">
                <button
                    v-for="item in courseList.getCourseListByName(courseName)"
                    :key="item.id"
                    type="button"
                    role="radio"
                    :aria-checked="item.isChoosen"
                    class="join__guild-list__box__el"
                    :class="{ choosen: item.isChoosen }"
                    @click="handleChooseCourse(item.id)"
                >
                    <div class="join__guild-list__box__el__wrapper">
                        <div class="join__guild-list__box__el__info">
                            <span class="join__guild-list__box__el__info__title">Course Name</span>
                            <span class="join__guild-list__box__el__info__text">{{ item.courseName }}</span>
                        </div>
                        <div class="join__guild-list__box__el__info">
                            <span class="join__guild-list__box__el__info__title">Duration</span>
                            <span class="join__guild-list__box__el__info__text">{{ item.duration }}</span>
                        </div>
                        <div class="join__guild-list__box__el__info">
                            <span class="join__guild-list__box__el__info__title">Status</span>
                            <span class="join__guild-list__box__el__info__text">{{ courseList.getEnrolment(item.id) ? 'Enrolled' : `Free in the demo, usually $ ${formatMoney(item.cost)}` }}</span>
                        </div>
                    </div>
                </button>
                <p v-if="!courseList.getCourseListByName(courseName).length" class="join-text">No courses found</p>
            </div>
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="join__buttons">
            <button type="button" class="join__buttons__next next-button btn-purple" @click="goNext">Next</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.join {
    &__header {
        display: flex;
        flex-direction: column;
        margin-bottom: 4.3rem;
    }

    &__search {
        display: flex;
        flex-direction: column;
    }

    &__guild-list {
        margin-top: 3rem;
        display: flex;
        flex-direction: column;

        &__box {
            display: flex;
            flex-direction: column;
            gap: 1.71rem;
            width: calc(100% + 1.8rem);
            max-height: 25.1rem;
            overflow-y: scroll;
            padding-right: 1.71rem;

            &__el {
                width: 100%;
                text-align: left;
                background: linear-gradient(90.13deg, rgba(144, 55, 214, 0.1) -5.32%, rgba(255, 255, 255, 0) 111.89%);
                border-radius: 15px;
                border: 3px solid rgba(144, 55, 214, 0);

                cursor: pointer;


                &:hover {
                    border: 3px solid rgba(144, 55, 214, 0.3);
                }

                &.choosen {
                    border: 3px solid rgba(144, 55, 214, 1);
                }

                &__wrapper {
                    padding: 1.2rem 7.44rem 1.2rem 3rem;
                    display: grid;
                    grid-template-columns: auto repeat(2, 6rem);
                    gap: 6rem;

                    @media only screen and (max-width: 850px) {
                        padding: 2rem 2.2rem 2.5rem 2.2rem;
                        grid-template-columns: auto repeat(2, 60px);
                        gap: 3rem;
                    }
                }

                &__info {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 1rem;

                    &__title {
                        font-weight: 400;
                        font-size: 1.36rem;
                        line-height: 1.62rem;

                        @media only screen and (max-width: 850px) {
                            font-size: 13px !important;
                        }
                    }

                    &__text {
                        font-weight: 600;
                        font-size: 1.71rem;
                        line-height: 85%;

                        @media only screen and (max-width: 850px) {
                            font-size: 15px !important;
                        }
                    }
                }
            }
        }
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 2.56rem;
    }
}
</style>
