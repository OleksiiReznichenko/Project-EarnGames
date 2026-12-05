<script setup lang="ts">
import { useBaseStore } from '@/stores/index';
import { EMAIL_ERROR, EXAMPLE_EMAIL, isFictionalEmail } from '@/services/demo/contact';

import { ref } from 'vue';

const baseStore = useBaseStore();

// THE EMAIL IS CHECKED BUT NEVER SENT OR SAVED
const email = ref('');

const subscribe = (): void => {
    if (!isFictionalEmail(email.value)) {
        baseStore.notify('Newsletter', EMAIL_ERROR, true);
        return;
    }
    email.value = '';
    baseStore.notify('Newsletter', 'Thanks! The demo does not send emails, so nothing was stored.');
};
</script>

<template>
    <footer class="footer">
        <div class="inner-container">
            <nav class="navigation">
                <div class="block">
                    <h2 class="title">Earn.Games</h2>
                    <ul class="list">
                        <li class="item">
                            <button type="button" class="link" @click="baseStore.notifyUnavailable('The privacy policy')">Privacy Policy</button>
                        </li>
                        <li class="item">
                            <button type="button" class="link" @click="baseStore.notifyUnavailable('The terms and conditions')">Terms and Conditions</button>
                        </li>
                    </ul>
                </div>
                <div class="block">
                    <h2 class="title">User Support</h2>
                    <ul class="list">
                        <li class="item">
                            <button type="button" class="link" @click="baseStore.notifyUnavailable('The help center')">Help Center</button>
                        </li>
                        <li class="item">
                            <button type="button" class="link" @click="baseStore.notifyUnavailable('The data center')">Data Center</button>
                        </li>
                    </ul>
                </div>
                <div class="block">
                    <h2 class="title">Service Support</h2>
                    <ul class="list">
                        <li class="item">
                            <router-link to="/academy" class="link">EG Academy</router-link>
                        </li>
                        <li class="item">
                            <router-link to="/governance" class="link">Governance</router-link>
                        </li>
                    </ul>
                </div>
                <div class="block info-block">
                    <h2 class="title">Stay updated with the latest Play-to-Earn games!</h2>
                    <form class="subscribe-form" @submit.prevent="subscribe">
                        <label for="footer-email" class="visually-hidden">Email</label>
                        <input id="footer-email" v-model="email" type="email" class="input" :placeholder="EXAMPLE_EMAIL" autocomplete="off">
                        <button type="submit" class="btn">Subscribe</button>
                    </form>
                    <p class="description">Demo form. Enter a fictional address, it is checked in the browser and never sent or saved.</p>
                </div>
            </nav>
            <div class="socials">
                <ul class="list">
                    <li class="item">
                        <button type="button" class="link" aria-label="Facebook" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/facebook.svg" alt="" class="icon">
                        </button>
                    </li>
                    <li class="item">
                        <button type="button" class="link" aria-label="Telegram" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/telegram.svg" alt="" class="icon">
                        </button>
                    </li>
                    <li class="item">
                        <button type="button" class="link" aria-label="YouTube" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/youtube.svg" alt="" class="icon">
                        </button>
                    </li>
                    <li class="item">
                        <button type="button" class="link" aria-label="TikTok" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/tiktok.svg" alt="" class="icon">
                        </button>
                    </li>
                    <li class="item">
                        <button type="button" class="link" aria-label="Discord" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/discord.svg" alt="" class="icon">
                        </button>
                    </li>
                    <li class="item">
                        <button type="button" class="link link-to-right" aria-label="Twitch" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/twitch.svg" alt="" class="icon">
                        </button>
                    </li>
                    <li class="item">
                        <button type="button" class="link link-to-right" aria-label="Medium" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/m.svg" alt="" class="icon">
                        </button>
                    </li>
                    <li class="item">
                        <button type="button" class="link link-to-right" aria-label="Instagram" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/instagram.svg" alt="" class="icon">
                        </button>
                    </li>
                    <li class="item">
                        <button type="button" class="link link-to-right" aria-label="LinkedIn" @click="baseStore.notifyUnavailable('Social media links')">
                            <img src="@/assets/svg/socials/linkdn.svg" alt="" class="icon">
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    </footer>
</template>

<style lang="scss" scoped>
.footer {
    position: relative;
    background-color: #392678;
    z-index: 10000;

    .inner-container {
        @include width-restriction;
        padding: 6.75rem 6.75rem 5.5rem;

        @media only screen and (max-width: 850px) {
            padding: 5rem 0 10rem;
        }

        @media only screen and (max-width: 500px) {
            padding: 5rem 0 2rem;
        }

        .navigation {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            grid-auto-columns: 1fr;

            @media only screen and (max-width: 850px) {
                grid-template-columns: repeat(2, 1fr);
                justify-content: center;
                grid-row-gap: 4rem;
                grid-column-gap: 4rem;
                width: 55rem;
                margin: 0 auto;
            }

            @media only screen and (max-width: 500px) {
                grid-template-columns: 1fr;
                grid-row-gap: 4rem;
                grid-column-gap: 4rem;
                width: 30rem;
            }

            .block {

                .title {
                    font-weight: 500;
                    font-size: 2.2rem;
                    margin-bottom: 2.5rem;

                    @media only screen and (max-width: 500px) {
                        font-size: 20px;
                    }
                }

                .list {

                    .item {
                        &:not(:last-child) {
                            margin-bottom: 1.25rem;
                        }

                        .link {

                            &:hover {
                                opacity: .7;
                            }
                        }
                    }
                }
            }

            .block.info-block {
                width: 30rem;
                margin-top: -1.5rem;

                @media only screen and (max-width: 500px) {
                    margin-top: 0;
                    width: 32rem;
                }

                .subscribe-form {
                    position: relative;
                    width: 100%;
                    margin-bottom: 2.15rem;

                    @media only screen and (max-width: 850px) {
                        width: 110%;
                    }

                    input {
                        border: 1px solid #F2F2F2;
                        border-radius: .85rem;
                        width: 100%;
                        padding: 1rem 11rem 1rem 2.25rem;

                        &::placeholder {
                            font-family: Qanelas;
                            font-weight: 500;
                            color: #625b7a;
                        }
                    }

                    .btn {
                        position: absolute;
                        top: 50%;
                        right: .5rem;
                        transform: translateY(-50%);
                        background-color: rgba(255, 255, 255, 0.1);
                        border-radius: 5px;
                        padding: .65rem .85rem;
                        width: 10rem;

                        @media only screen and (max-width: 850px) {
                            width: 11rem;
                            font-size: 14px !important;
                        }

                        &:hover {
                            background-color: rgba(255, 255, 255, 0.3);
                        }
                    }
                }
            }
        }

        .socials {
            position: absolute;
            bottom: 3.15rem;
            left: 6.25rem;

            @media only screen and (min-width: 1920px) {
                left: calc((100vw - 1920px) / 2 + 6.25rem);
            }

            @media only screen and (max-width: 850px) {
                left: 50%;
                transform: translateX(-50%);
                bottom: 2rem;
            }

            @media only screen and (max-width: 500px) {
                position: static;
                transform: none;
                width: 40rem;
                margin: 0 auto;
                margin-top: 3rem;
            }

            .list {
                display: flex;
                align-items: center;

                @media only screen and (max-width: 500px) {
                    display: grid;
                    grid-template-columns: repeat(5, 1fr);
                    justify-content: center;
                    justify-items: center;
                    text-align: center;
                }

                .item {
                    &:not(:last-of-type) {
                        margin-right: 1.25rem;
                    }

                    .link {
                        width: 5.25rem;
                        height: 5.25rem;

                        &:hover {
                            opacity: .7;
                            transform: scale(1.1);
                        }

                        .icon {
                            width: 100%;
                            height: 100%;
                        }
                    }
                }
            }

            .link.link-to-right {
                @media only screen and (max-width: 500px) {
                    margin-right: -7.5rem;
                }
            }
        }
    }
}
</style>