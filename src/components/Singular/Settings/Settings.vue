<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useLanguageDropdown } from '@/stores/languageDropdown';
import { useUserStore } from '@/stores/user';
import { useBaseStore } from '@/stores/index';

// DROPDOWN DATA
const dropdownStatus = useLanguageDropdown();
const userStore = useUserStore();
const baseStore = useBaseStore();
const { settings } = storeToRefs(userStore);

const languages = ['English', 'Polish', 'Spanish', 'German'];

// ONLY ENGLISH IS INCLUDED IN THE DEMO
const handleChangeChoosenLanguage = (language: string): void => {
    dropdownStatus.closeDropdown();
    if (language !== 'English') {
        baseStore.notify('Language', `${language} is not included in the demo.`);
        return;
    }
    dropdownStatus.changeLanguage(language);
    userStore.updateSettings({ language });
}

// DROPDOWN OPEN HANDLER
const handleOpenLanguageDropdown = () => {
    dropdownStatus.changeStatus();
}

const toggle = (field: 'emailNotifications' | 'newsletter'): void => {
    userStore.updateSettings({ [field]: !settings.value[field] });
    baseStore.notify('Settings', settings.value[field] ? 'Turned on. Nothing is sent in the demo.' : 'Turned off.');
};
</script>

<template>
    <div class="settings">
        <div class="settings__box desktop">
            <div class="settings__box__table">
                <div class="settings__box__table__row">
                    <span class="settings__box__table__row__info__title">Language</span>
                    <div class="settings__box__table__row__data"></div>
                    <button type="button" class="settings__box__table__row__data language" :aria-expanded="dropdownStatus.$state.isLanguageDropdownOpen"
                    @click.stop="handleOpenLanguageDropdown">{{ dropdownStatus.$state.language }}</button>
                    <div class="settings__box__table__row__language-dropdown"
                        :class="{ closed: !dropdownStatus.$state.isLanguageDropdownOpen }">
                        <div class="settings__box__table__row__language-dropdown__wrapper">
                            <button v-for="language in languages" :key="language" type="button" @click.stop="handleChangeChoosenLanguage(language)"
                                class="settings__box__table__row__language-dropdown__language">{{ language }}</button>
                        </div>
                    </div>
                </div>
                <div class="settings__box__table__row">
                    <span class="settings__box__table__row__info__title">Notifications</span>
                    <span class="settings__box__table__row__info__title">News, Activity, Transaction Alerts, System
                        Messages</span>
                    <button type="button" class="settings__box__table__row__button btn" :aria-pressed="settings.emailNotifications" @click="toggle('emailNotifications')">{{ settings.emailNotifications ? 'On' : 'Off' }}</button>
                </div>
                <div class="settings__box__table__row">
                    <span class="settings__box__table__row__info__title">Promotional newsletter</span>
                    <div class="settings__box__table__row__data"></div>
                    <button type="button" class="settings__box__table__row__button btn" :aria-pressed="settings.newsletter" @click="toggle('newsletter')">{{ settings.newsletter ? 'On' : 'Off' }}</button>

                </div>
            </div>
        </div>
        <div class="settings__box mobile">
            <div class="settings__box__table">
                <div class="settings__box__table__row">
                    <span class="settings__box__table__row__info__data" 
                   >Language</span>
                    <button type="button" class="settings__box__table__row__data language" :aria-expanded="dropdownStatus.$state.isLanguageDropdownOpen"
                    @click.stop="handleOpenLanguageDropdown">{{ dropdownStatus.$state.language }}</button>
                    <div class="settings__box__table__row__language-dropdown"
                        :class="{ closed: !dropdownStatus.$state.isLanguageDropdownOpen }">
                        <div class="settings__box__table__row__language-dropdown__wrapper">
                            <button v-for="language in languages" :key="language" type="button" @click.stop="handleChangeChoosenLanguage(language)"
                                class="settings__box__table__row__language-dropdown__language">{{ language }}</button>
                        </div>
                    </div>
                </div>
                <div class="settings__box__table__row">
                    <div class="settings__box__table__row__info">
                        <span class="settings__box__table__row__info__data start">Notifications</span>
                        <span class="settings__box__table__row__info__descr">News, Activity, Transaction Alerts,
                            System
                            Messages</span>
                    </div>
                    <button type="button" class="settings__box__table__row__button btn" :aria-pressed="settings.emailNotifications" @click="toggle('emailNotifications')">{{ settings.emailNotifications ? 'On' : 'Off' }}</button>
                </div>
                <div class="settings__box__table__row">
                    <span class="settings__box__table__row__info__data">Promotional newsletter</span>
                    <button type="button" class="settings__box__table__row__button btn" :aria-pressed="settings.newsletter" @click="toggle('newsletter')">{{ settings.newsletter ? 'On' : 'Off' }}</button>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.settings {
    display: flex;
    flex-direction: column;
    padding-bottom: 6rem;

    &__box {
        display: flex;
        flex-direction: column;
        width: 80%;

        @media only screen and (max-width: 850px) {
            width: 100%;
        }

        margin-top: 5.2rem;

        &:first-child {
            margin-top: 1rem;
        }

        &__table {

            &__row {
                display: grid;
                grid-template-columns: 21rem auto 15rem;
                gap: 5rem;
                padding: 2.2rem 0;
                position: relative;

                &:first-child {
                    padding-top: 0;
                }

                border-top: 1px solid rgba(242, 242, 242, 0.2);

                @media only screen and (max-width: 850px) {
                    grid-template-columns: auto 15rem;
                    border-top: none;
                    border-bottom: 1px solid rgba(242, 242, 242, 0.2);
                }

                &:first-child {
                    border: none;

                    @media only screen and (max-width: 850px) {
                        border-bottom: 1px solid rgba(242, 242, 242, 0.2);
                    }
                }

                &__info {
                    display: flex;
                    flex-direction: column;

                    &__title {
                        font-weight: 600;
                        font-size: 1.71rem;
                        line-height: 120%;
                        align-self: center;
                    }

                    &__data {
                        align-self: center;
                        background-size: 2.1rem;
                        align-self: center;
                        font-size: 1.54rem;
                        line-height: 140%;


                        &.start {
                            align-self: flex-start;
                        }
                    }

                    &__descr {
                        font-weight: 400;
                        font-size: 1.36rem;
                        line-height: 140%;
                        color: #858585;
                        margin-top: 1rem;
                    }
                }

                &__data {
                    justify-self: flex-end;
                    background-image: url('@/assets/svg/Settings/settings-arrow-down.svg');
                    background-repeat: no-repeat;
                    background-position: right;
                    padding-right: 2.6rem;
                    align-self: center;
                    font-size: 1.54rem;
                    line-height: 140%;


                    &.language:hover {
                        opacity: 0.8;
                    }
                }

                &__button {
                    background: linear-gradient(90.71deg, rgba(255, 255, 255, 0.094) 0.51%, rgba(240, 237, 247, 0.049) 116.99%);
                    backdrop-filter: blur(40px);
                    border: 1px solid #FFFFFF0F;
                    border-radius: 7px;
                    color: var(--color-white);
                    height: 3.85rem;
                    align-self: center;
                }

                &__language-dropdown {
                    position: absolute;
                    transition: all .3s;
                    right: 0;
                    top: 3rem;

                    background: var(--color-black);
                    border: 1px solid var(--color-grey);
                    border-radius: 9px;

                    z-index: 100;

                    &__wrapper {
                        padding: 2.2rem 6.5rem 2.2rem 2.2rem;
                        display: flex;
                        flex-direction: column;
                        gap: 1.3rem;
                    }

                    &__language {
                        font-weight: 600;
                        font-size: 1.71rem;
                        line-height: 120%;
                        cursor: pointer;

                        &:hover {
                            opacity: 0.8;
                        }
                    }
                }
            }

        }
    }
}
</style>