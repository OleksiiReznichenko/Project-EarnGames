<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserStore } from '@/stores/user';
import { useBaseStore } from '@/stores/index';

type Field = 'username' | 'email' | 'phone' | 'bio';

const userStore = useUserStore();
const baseStore = useBaseStore();
const { user } = storeToRefs(userStore);

// FIELD THAT IS EDITED AT THE MOMENT
const editing = ref<Field | null>(null);
const values = reactive<Record<Field, string>>({ username: '', email: '', phone: '', bio: '' });
const error = ref('');

// INPUT FOCUS AFTER PRESSING CHANGE BUTTON
const startEditing = async (field: Field, id: string): Promise<void> => {
    values[field] = user.value[field];
    editing.value = field;
    error.value = '';
    await nextTick();
    document.getElementById(id)?.focus();
};

// SAVE WITH ENTER OR WHEN THE FIELD LOSES FOCUS, ESCAPE CANCELS
const endEditing = (): void => {
    const field = editing.value;
    if (!field) return;

    if (values[field] === user.value[field]) {
        editing.value = null;
        return;
    }
    const result = userStore.updateProfile(field, values[field]);
    if (!result.ok) {
        error.value = result.message;
        return;
    }
    error.value = '';
    editing.value = null;
    baseStore.notify('Profile', result.message);
};

const cancel = (): void => {
    editing.value = null;
    error.value = '';
};

// SWITCH BETWEEN THE BUNDLED AVATARS, NO FILES ARE UPLOADED
const replaceAvatar = (): void => {
    userStore.changeAvatar();
    baseStore.notify('Profile', 'Avatar changed. The demo uses bundled pictures only.');
};
</script>

<template>
    <div class="myProfile desktop">
        <div class="myProfile__el name">
            <div class="myProfile__el__img-box">
                <span class="myProfile__el__img-box__img"><img :src="user.avatar" alt="Your avatar"
                        class="myProfile__el__img-box__img" /></span>
                <button type="button" class="myProfile__el__img-box__button btn" @click="replaceAvatar">Replace</button>
            </div>
        </div>
        <div class="myProfile__box">
            <div class="myProfile__el">
                <div class="myProfile__el__name-change-box">
                    <span v-if="editing !== 'username'" class="myProfile__el__name-change-box__text">{{ user.username }}</span>
                    <input v-else v-model="values.username" id="changeName" aria-label="Name" maxlength="24"
                        @blur="endEditing" @keyup.enter="endEditing" @keyup.esc="cancel" type="text" autocomplete="off"
                        class="myProfile__el__name-change-box__text">
                    <button v-if="editing !== 'username'" type="button" aria-label="Change name" @click="startEditing('username', 'changeName')"
                        class="myProfile__el__name-change-box__button"></button>
                </div>
                <span class="myProfile__el__status">{{ user.status }}</span>
            </div>
            <div class="myProfile__el">
                <span class="myProfile__el__title">Email</span>
                <span v-if="editing !== 'email'" class="myProfile__el__info">{{ user.email }}</span>
                <input v-else v-model="values.email" id="changeEmail" aria-label="Email" maxlength="60"
                    @blur="endEditing" @keyup.enter="endEditing" @keyup.esc="cancel" type="email" autocomplete="off"
                    class="myProfile__el__info">
                <button v-if="editing !== 'email'" type="button" aria-label="Change email" @click="startEditing('email', 'changeEmail')"
                    class="myProfile__el__change-button"></button>
            </div>
            <div class="myProfile__el">
                <span class="myProfile__el__title">Phone</span>
                <span v-if="editing !== 'phone'" class="myProfile__el__info">{{ user.phone }}</span>
                <input v-else v-model="values.phone" id="changePhone" aria-label="Phone" maxlength="20"
                    @blur="endEditing" @keyup.enter="endEditing" @keyup.esc="cancel" type="tel" autocomplete="off"
                    class="myProfile__el__info">
                <button v-if="editing !== 'phone'" type="button" aria-label="Change phone" @click="startEditing('phone', 'changePhone')"
                    class="myProfile__el__change-button"></button>
            </div>
            <div class="myProfile__el">
                <span class="myProfile__el__title">About</span>
                <span v-if="editing !== 'bio'" class="myProfile__el__info">{{ user.bio }}</span>
                <input v-else v-model="values.bio" id="changeBio" aria-label="About" maxlength="180"
                    @blur="endEditing" @keyup.enter="endEditing" @keyup.esc="cancel" type="text" autocomplete="off"
                    class="myProfile__el__info">
                <button v-if="editing !== 'bio'" type="button" aria-label="Change description" @click="startEditing('bio', 'changeBio')"
                    class="myProfile__el__change-button"></button>
            </div>
            <p v-if="error" class="form-error" role="alert">{{ error }}</p>
            <p class="demo-note">Use fictional details only, such as an @example.com address and a 555-01xx number. They are stored in this browser and never sent anywhere.</p>
        </div>
    </div>
    <div class="myProfile mobile">
        <div class="myProfile__box">
            <div class="myProfile__el">
                <span class="myProfile__el__img-box__img"><img :src="user.avatar" alt="Your avatar"
                        class="myProfile__el__img-box__img"></span>
                <div class="myProfile__el__mobile">
                    <span v-if="editing !== 'username'" class="myProfile__el__name-change-box__text">{{ user.username }}</span>
                    <input v-else v-model="values.username" id="changeNameMobile" aria-label="Name" maxlength="24"
                        @blur="endEditing" @keyup.enter="endEditing" @keyup.esc="cancel" type="text" autocomplete="off"
                        class="myProfile__el__name-change-box__text">
                    <div class="myProfile__el__mobile__box">
                        <button type="button" aria-label="Change name" @click="startEditing('username', 'changeNameMobile')"
                            class="myProfile__el__name-change-box__button"></button>
                        <button type="button" class="myProfile__el__img-box__button btn" @click="replaceAvatar">Replace</button>
                    </div>
                </div>
            </div>
            <div class="myProfile__el">
                <button type="button" aria-label="Change email" @click="startEditing('email', 'changeEmailMobile')"
                    class="myProfile__el__name-change-box__button"></button>
                <div class="myProfile__el__mobile-box">
                    <span class="myProfile__el__title">Email</span>
                    <span v-if="editing !== 'email'" class="myProfile__el__info">{{ user.email }}</span>
                    <input v-else v-model="values.email" id="changeEmailMobile" aria-label="Email" maxlength="60"
                        @blur="endEditing" @keyup.enter="endEditing" @keyup.esc="cancel" type="email" autocomplete="off"
                        class="myProfile__el__info">
                </div>
            </div>
            <div class="myProfile__el">
                <button type="button" aria-label="Change phone" @click="startEditing('phone', 'changePhoneMobile')"
                    class="myProfile__el__name-change-box__button"></button>
                <div class="myProfile__el__mobile-box">
                    <span class="myProfile__el__title">Phone</span>
                    <span v-if="editing !== 'phone'" class="myProfile__el__info">{{ user.phone }}</span>
                    <input v-else v-model="values.phone" id="changePhoneMobile" aria-label="Phone" maxlength="20"
                        @blur="endEditing" @keyup.enter="endEditing" @keyup.esc="cancel" type="tel" autocomplete="off"
                        class="myProfile__el__info">
                </div>
            </div>
            <p v-if="error" class="form-error" role="alert">{{ error }}</p>
            <p class="demo-note">Use fictional details only, such as an @example.com address and a 555-01xx number. They are stored in this browser and never sent anywhere.</p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.myProfile {
    display: grid;
    grid-template-columns: 11rem auto;
    align-items: center;
    gap: 2.56rem;

    @media only screen and (max-width: 850px) {
        grid-template-columns: 100%;
    }

    &__box {
        display: grid;
        grid-template-columns: repeat(3, 20rem);
        gap: 9rem;


        @media only screen and (max-width: 1300px) {
            grid-template-columns: repeat(3, 15rem);
        }

        @media only screen and (max-width: 850px) {
            grid-template-columns: 100%;
            gap: 2rem;
        }
    }


    &__el {
        display: flex;
        flex-direction: column;
        position: relative;
        gap: 1.3rem;

        &__change-button {
            position: absolute;
            left: -3.2rem;
            top: 4.45rem;
            background-image: url('@/assets/svg/Settings/change-name-button.svg');
            background-size: cover;
            height: 2.05rem;
            width: 2.05rem;

            &:hover {
                transform: scale(1.2);
            }

            @media only screen and (max-width: 850px) {
                display: none;
            }
        }


        &__mobile {
            display: flex;
            flex-direction: column;
            width: 100%;
            overflow: hidden;
            margin-left: 1rem;

            &>.myProfile__el__name-change-box__text {
                margin-bottom: 1rem;
            }

            &__box {
                display: flex;
                align-items: center;

                &>.myProfile__el__name-change-box__button {
                    margin-right: 1rem;
                }
            }
        }

        @media only screen and (max-width: 850px) {
            flex-direction: row;
            align-items: center;
            padding-bottom: 2rem;
            border-bottom: 1px solid rgba(242, 242, 242, 0.2);
        }

        &__mobile-box {
            display: flex;
            flex-direction: column;
            width: 100%;
        }

        &__name-change-box {
            display: flex;
            align-items: center;

            &__text {
                display: block;
                font-weight: 600;
                font-size: 2.73rem;
                line-height: 3.34rem;
                color: var(--color-white);
                max-width: 18rem;
                white-space: nowrap;
                overflow-x: hidden;

                @media only screen and (max-width: 850px) {
                    max-width: 100%;
                }
            }

            &__button {
                background-image: url('@/assets/svg/Settings/change-name-button.svg');
                background-size: cover;
                height: 2.05rem;
                width: 2.05rem;
                margin-left: 0.85rem;

                @media only screen and (max-width: 850px) {
                    opacity: 0.7;
                    min-height: 2.5rem;
                    min-width: 2.5rem;
                    margin-left: 0;
                }

                &:hover {
                    transform: scale(1.2);
                }
            }
        }

        &__title,
        &__status {
            font-weight: 400;
            font-size: 1.36rem;
            line-height: 1.62rem;
            opacity: 0.8;
            padding-top: 1.54rem;

            @media only screen and (max-width: 850px) {
                padding-top: 0;
            }
        }

        &__status {
            background-image: url('@/assets/svg/Settings/check-ambassador.svg');
            background-position: left;
            background-repeat: no-repeat;
            background-size: 1.2rem;
            padding-left: 1.7rem;
            color: rgba(255, 255, 255, 0.6);
            opacity: 1;
            padding-top: 0;
        }

        &__info {
            font-size: 1.71rem;
            line-height: 2.05rem;
            display: block;
            overflow: hidden;
            white-space: nowrap;
            max-width: 100%;
        }

        &__img-box {
            display: grid;
            grid-template-columns: 100%;
            align-items: center;
            gap: 1.3rem;
            justify-items: center;

            &__img {
                border-radius: 100%;
                height: 11rem;
                width: 11rem;
                cursor: pointer;
                transition: all .3s;

                &:hover {
                    opacity: 0.7;
                }
            }

            &__button {
                font-weight: 600;
                font-size: 1.71rem;
                line-height: 85%;
                cursor: pointer;
            }
        }
    }

    :deep(#pic-input) {
        display: none;
    }
}
</style>