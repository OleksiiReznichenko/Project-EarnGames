<script setup lang="ts">
import { reactive } from 'vue';
import { storeToRefs } from 'pinia';
import Input from '@/components/Reusable/CreativeStudio/Input.vue';
import { useCreativeStudioStore } from '@/stores/creativeStudio';
import { useUserStore } from '@/stores/user';
import { useBaseStore } from '@/stores/index';

const studioStore = useCreativeStudioStore();
const userStore = useUserStore();
const baseStore = useBaseStore();
const { settings } = storeToRefs(studioStore);
const { user } = storeToRefs(userStore);

// LOCAL COPY OF THE FORM, SAVED WITH THE BUTTON
const form = reactive({ ...settings.value });

const save = (): void => {
    baseStore.notifyResult('Studio', studioStore.updateSettings({ ...form, linked: settings.value.linked }));
};

const socials = ['Telegram', 'Twitter', 'Facebook'];
</script>

<template>
    <div class="page page-profile-settings">
        <h2 class="title">Basic information</h2>
        <div class="main">
            <div class="left-holder">
                <div class="line mobile"></div>
                <div class="left">
                    <div class="img-container">
                        <img class="img" :src="user.avatar" alt="" />
                    </div>
                    <button type="button" class="replace" @click="userStore.changeAvatar()">Replace</button>
                </div>
                <div class="line mobile"></div>
            </div>
            <div class="right">
                <div class="block">
                    <Input name="Name" v-model="form.name"/>
                    <Input name="Display name" v-model="form.displayName"/>
                </div>
                <div class="block">
                    <Input name="Country" v-model="form.country"/>
                    <Input name="City" v-model="form.city"/>
                </div>
                <Input name="Description" :isInput="false" v-model="form.description"/>
                <button type="button" class="button btn-purple save-button" @click="save">Save</button>
            </div>
        </div>
        <div class="social">
            <h2 class="title">Social network</h2>
            <div class="social-list">
                <template v-for="(item, index) in socials" :key="item">
                    <div v-if="index" class="line desktop"></div>
                    <div class="social-item">
                        <div class="social-left">
                            <img v-if="item === 'Telegram'" class="social-img" src="@/assets/svg/CreativeStudio/telegram.svg" alt="" />
                            <img v-else-if="item === 'Twitter'" class="social-img" src="@/assets/svg/CreativeStudio/twitter.svg" alt="" />
                            <img v-else class="social-img" src="@/assets/svg/CreativeStudio/facebook.svg" alt="" />
                            <h3 class="social-title">{{ item }}</h3>
                        </div>
                        <button type="button" class="social-button" :aria-pressed="settings.linked.includes(item)" @click="studioStore.toggleLinked(item)">{{ settings.linked.includes(item) ? 'Linked, demo' : 'Bind' }}</button>
                    </div>
                </template>
            </div>
            <p class="demo-note">Binding is illustrative. No social accounts are connected.</p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.save-button {
    align-self: flex-start;
    margin-top: 2rem;
}

.page-profile-settings {
    width: 100%;
    .title {
        font-weight: 600;
        font-size: 2.74rem;
        line-height: 120%;

        @media (max-width: 850px) {
            font: 4.51rem;
        }
    }
    .main {
        margin-top: 6.34rem;
        display: flex;
        flex-flow: row;
        gap: 3.42rem;
        width: 100%;

        @media (max-width: 850px) {
            margin-top: 2.96rem;
            flex-flow: column;
        }
    }
    .left {
        display: flex;
        flex-flow: column;
        gap: 1.28rem;
        align-items: center;

        @media (max-width: 850px) {
            align-items: center;
            flex-flow: row;
            justify-content: left;
            gap: 3.52rem;
        }
    }
    .left-holder {
        @media (max-width: 850px) {
            display: flex;
            flex-flow: column;
            gap: 2.81rem;
        }
    }
    .replace {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;

        @media (max-width: 850px) {
            font-size: 2.81rem;
        }
    }
    .img-container {
        cursor: pointer;
    }
    .img {
        width: 10.27rem;
        height: 10.27rem;
        border-radius: 100%;

        @media (max-width: 850px) {
            width: 11.26rem;
            height: 11.26rem;
        }
    }
    .right {
        width: 100%;

        display: flex;
        flex-flow: column;
        gap: 2.56rem;

        @media (max-width: 850px) {
            gap: 2.81rem;
        }
    }
    .block {
        width: 100%;
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 2.56rem;

        @media (max-width: 850px) {
            flex-flow: column;
            gap: 2.81rem;
        }
    }

    .social {
        margin-top: 4.28rem;

        display: flex;
        flex-flow: column;
        gap: 4.28rem;

        @media (max-width: 850px) {
            margin-top: 5.63rem;
            gap: 4.22rem;
        }
    }
    .social-list {
        display: flex;
        flex-flow: column;
        gap: 1.71rem;

        @media (max-width: 850px) {
            gap: 2.81rem;
        }
    }
    .social-item {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
        align-items: center;
    }
    .social-left {
        display: flex;
        flex-flow: row;
        gap: 1.71rem;
        align-items: center;
        @media (max-width: 850px) {
            gap: 2.11rem;
        }
    }
    .social-img {
        width: 4.71rem;
        height: 4.71rem;
        @media (max-width: 850px) {
            width: 5.63rem;
            height: 5.63rem;
        }
    }
    .social-title {
        font-weight: 600;
        font-size: 1.71rem;
        line-height: 85%;

        @media (max-width: 850px) {
            font-size: 2.81rem;
        }
    }
    .social-button {
        padding: 0.94rem 4.62rem;

        background: linear-gradient(90.71deg, rgba(255, 255, 255, 0.094) 0.51%, rgba(240, 237, 247, 0.049) 116.99%);
        backdrop-filter: blur(40px);

        border-radius: 7px;

        border: 1px solid rgba(255, 255, 255, 0.2);

        font-weight: 400;
        font-size: 1.71rem;
        line-height: 140%;

        @media (max-width: 850px) {
            padding: 1.55rem 5.56rem;
            font-size: 2.25rem;
        }
    }
    .social-button:hover {
        filter: brightness(75%);
    }
}
</style>