<script setup lang="ts">
import { computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Step from "@/components/Reusable/Steps.vue";
import { useCoursesList } from '@/stores/courseList';

const route = useRoute();
const router = useRouter();
const store = useCoursesList();

// ROUTES OF THE STEPS
const names = ["joinCourseFirst","joinCourseSecond","joinCourseThird","joinCourseFourth"];

const currentStep = computed(() => Number(route.meta.step ?? 1));

// COURSE FROM THE COURSE PAGE
if (typeof route.query.course === 'string') store.setIsChoosen(route.query.course);

// A STEP CAN BE OPENED ONLY WHEN THE PREVIOUS ONES ARE FILLED
watch(currentStep, step => {
    const allowedStep = store.getAllowedStep(step);
    if (allowedStep < step) router.replace({ name: names[allowedStep - 1] });
}, { immediate: true });

// MOVE THE MOBILE STEPS TO THE CURRENT ONE
const page = computed(() => currentStep.value === 1
    ? 'translateX(0rem)'
    : `translateX(${-19 + (-22.572) * (currentStep.value - 2)}rem)`);

// GO BACK BUTTON HANDLER
const handleGoBack = () => {
    if (window.history.state?.back) {
        router.back();
    } else {
        router.push('/academy');
    }
};

// PAGES DATA
const Steps = computed(() => ["Course","Personal Details","Purpose","Wallet"].map((title, index) => ({
    title,
    number: String(index + 1),
    isActive: currentStep.value === index + 1,
})));
</script>

<template>
    <div class="page page-joinGuild">
        <div class="inner-container">
            <div class="page-joinGuild__header">
                <button type="button" class="page-joinGuild__header__back-button" @click="handleGoBack()">Back</button>
                <h1 class="page-joinGuild__header__title">Apply to join the course</h1>
                <span class="page-joinGuild__header__text">Follow 4 simple steps to start learning</span>
            </div>
            <div class="page-joinGuild__content">
                <div class="page-joinGuild__content__steps desktop">
                    <Step v-for="item in Steps" :key="item.number" :title="item.title" :number="item.number" :isActive="item.isActive"
                        :numberOfSteps="Steps.length" />
                </div>
                <div class="page-joinGuild__content__steps__mobile mobile">
                    <Step v-for="item in Steps" :key="item.number" :title="item.title" :number="item.number" :isActive="item.isActive"
                        :numberOfSteps="Steps.length" />
                </div>
                <div class="page-joinGuild__content__box">
                    <RouterView />
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="scss" scoped>
.page-joinGuild {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background: linear-gradient(258.81deg, #0F0041 -29.36%, #0B0813 122.35%), linear-gradient(196.65deg, #0D2E5A 2.27%, #5F92E6 104.63%), #000000;
    font-weight: 500;

    &__header {
        display: flex;
        flex-direction: column;

        &__back-button {
            background: url('@/assets/svg/Tournaments/back-arrow.svg') no-repeat;
            background-position: left;
            padding-left: 2.7rem;
            font-size: 1.54rem;
            line-height: 85%;
            align-self: flex-start;

            @media only screen and (max-width: 850px) {
                font-size: 15px !important;
            }

            &:hover {
                opacity: 0.8;
            }
        }

        &__title {
            margin-top: 2.2rem;
            font-weight: 700;
            font-size: 5.47rem;
            line-height: 7.1rem;

            color: var(--color-white);
        }

        &__text {
            margin-top: 1rem;
            font-weight: 600;
            font-size: 1.55rem;
            line-height: 85%;
        }
    }

    &__content {
        display: flex;
        width: 80%;
        margin: 5.2rem auto 0;

        @media only screen and (max-width: 850px) {
            width: 100%;
            flex-direction: column;
        }

        &__steps {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            width: 21.5rem;
            gap: 5.2rem;
            padding-right: 5.2rem;
            border-right: 2px solid;
            border-color: rgba(53, 25, 75, 1);
            height: 50rem;

            &__mobile {
                display: flex;
                gap: 2rem;
                margin-bottom: 7rem;
                white-space: nowrap;
                width: 100%;
                // transform: translateX(-20rem);
                transform: v-bind(page);

                @media only screen and (max-width: 600px) {
                    width: 1000px;
                }
            }

        }

        &__box {
            margin: 0 auto;
            width: 65%;

            @media only screen and (max-width: 850px) {
                width: 100%;
            }
        }
    }

    :deep(.join-title) {
        font-weight: 600;
        font-size: 2.75rem;
        line-height: 85%;
        margin-bottom: 2.2rem;

        @media only screen and (max-width: 850px) {
            margin-bottom: 1.5rem;
            font-size: 23px !important;
        }
    }

    :deep(.join-text) {
        font-weight: 600;
        font-size: 1.54rem;
        line-height: 85%;

        @media only screen and (max-width: 850px) {
            font-weight: 400;
            font-size: 15px !important;
            line-height: normal;
        }
    }

    :deep(.join-sub-title) {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;
        margin-bottom: 1.71rem;

        @media only screen and (max-width: 850px) {
            margin-bottom: 1.5rem;
            font-size: 15px !important;

        }
    }

    :deep(.join-input) {
        width: 100%;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 15px;
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 85%;
        padding: 1.71rem 2.4rem;

        &::placeholder {
            color: #9E9E9E;
        }

        @media only screen and (max-width: 850px) {
            border-radius: 10px;
            font-size: 15px !important;
        }
    }

    :deep(.next-button),
    :deep(.back-button) {
        font-weight: 600;
        font-size: 2.05rem;
        line-height: 85%;
    }

    :deep(.back-button) {
        &:hover {
            transform: scale(1.1);
        }

        @media only screen and (max-width: 850px) {
            display: none;
            font-size: 17px !important;
        }
    }

    :deep(.next-button) {
        margin-left: 5.2rem;
        padding: 1.1rem 5.56rem;

        @media only screen and (max-width: 850px) {
            background-color: rgba(144, 55, 214, 0.2);
            border-color: rgba(144, 55, 214, 1);
            border-radius: 10px;
            text-align: center;
            position: absolute;
            bottom: 3rem;
            margin-left: 0;
        }

        @media only screen and (max-width: 850px) {
            font-size: 15px !important;
        }

        @media only screen and (min-width: 750px) and (max-width: 850px) {
            width: 70%;
            left: 15%;
        }

        @media only screen and (min-width: 600px) and (max-width: 750px) {
            width: 75%;
            left: 12.5%;
        }

        @media only screen and (min-width: 450px) and (max-width: 600px) {
            width: 90%;
            left: 5%;
        }

        @media only screen and (max-width: 450px) {
            width: 92%;
            left: 4%;
        }
    }


    :deep(.hr) {
        display: none;
        background-color: rgb(53, 25, 75);
        border: none;
        width: 10rem;
        height: 0.42rem;
        margin-top: 4.28rem;

        @media only screen and (max-width: 850px) {
            display: block;
        }
    }

    .inner-container {
        @include width-restriction;
        padding: 11rem 6.35rem 5rem;

        @media only screen and (max-width: 850px) {
            padding: 11rem 0 5rem;
        }
    }
}
</style>