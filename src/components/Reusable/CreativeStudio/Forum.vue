<script setup lang="ts">
import type { PropType } from 'vue';

export type ForumTopic = {
    views: string,
    title: string,
    author: string,
    date: string,
    votes: number,
    replies: number,
    reads: string,
    last: string,
    lastDate: string,
}

const props = defineProps({
    topic: {
        type: Object as PropType<ForumTopic>,
        required: true
    }
});
</script>

<template>
    <div class="creative-studio-forum">
        <div class="desktop">
            <div class="left">
                <div class="left-block">
                    <div class="money">{{ props.topic.views }}</div>
                    <span class="stream">{{ props.topic.title }}</span>
                </div>
                <div class="left-block">
                    <h4 class="title">{{ props.topic.author }}</h4>
                    <span class="date">{{ props.topic.date }}</span>
                </div>
            </div>
            <div class="right">
                <div class="block">
                    <h4 class="value">{{ props.topic.votes }}</h4>
                    <span class="key">Votes</span>
                </div>
                <div class="block">
                    <h4 class="value">{{ props.topic.replies }}</h4>
                    <span class="key">Replies</span>
                </div>
                <div class="block">
                    <h4 class="value">{{ props.topic.reads }}</h4>
                    <span class="key">Reads</span>
                </div>
                <div class="block">
                    <h4 class="value">Last Post: {{ props.topic.last }}</h4>
                    <span class="key">{{ props.topic.lastDate }}</span>
                </div>
            </div>
        </div>
        <div class="mobile">
            <div class="top">
                <span class="money">{{ props.topic.views }}</span>
                <h4 class="stream">{{ props.topic.title }}</h4>
                <div class="left-block">
                    <h4 class="title">{{ props.topic.author }}</h4>
                    <span class="date">{{ props.topic.date }}</span>
                </div>
            </div>
            <div class="line"></div>
            <div class="center">
                <div class="block">
                    <h4 class="value">{{ props.topic.votes }}</h4>
                    <span class="key">Votes</span>
                </div>
                <div class="block">
                    <h4 class="value">{{ props.topic.replies }}</h4>
                    <span class="key">Replies</span>
                </div>
                <div class="block">
                    <h4 class="value">{{ props.topic.reads }}</h4>
                    <span class="key">Reads</span>
                </div>
            </div>
            <div class="line"></div>
            <div class="block bottom">
                <h4 class="value">Last Post: {{ props.topic.last }}</h4>
                <span class="key">{{ props.topic.lastDate }}</span>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.creative-studio-forum {
    .money {
        background: var(--color-yellow);
        border-radius: 3px;
        padding: 0.08rem 1.11rem;
        font-weight: 400;
        font-size: 1rem;
        line-height: 140%;
        white-space: nowrap;
        height: fit-content;

        @media (max-width: 850px) {
            font-size: 1.71rem;
        }
    }
    .stream {
            font-weight: 500;
            font-size: 1.54rem;
            line-height: 140%;

            @media (max-width: 850px) {
                font-size: 2.53rem;
                margin-top: 1rem;
            }
    }
    .left-block {
        display: flex;
        flex-flow: row;
        gap: 0.86rem;

        @media (max-width: 850px) {
            gap: 1.41rem;
            margin-top: 0.7rem;
        }
    }
    .title {
        font-weight: 500;
        font-size: 1.2rem;
        line-height: 140%;

        @media (max-width: 850px) {
            font-size: 2rem;   
        }
    }
    .date {
        color: #858585;
        font-weight: 400;
        font-size: 1.2rem;
        line-height: 140%;
        @media (max-width: 850px) {
            font-size: 2rem;   
        }
    }
    .block {
        display: flex;
        flex-flow: column;
        text-align: center;
        gap: 0.17rem;

        @media (max-width: 850px) {
            gap: 0.28rem;
        }
    }
    .value {
        font-weight: 500;
        font-size: 1.54rem;
        line-height: 140%;

        @media (max-width: 850px) {
            font-size: 2.53rem;
        }
    }

    .key {
        font-weight: 400;
        font-size: 1.2rem;
        line-height: 140%;

        opacity: 0.5;

        @media (max-width: 850px) {
            font-size: 2rem;
        }
    }

    .desktop {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
        align-items: center;

        @media (max-width: 1000px) {
            align-items: flex-start;
        }
        .video {
            border-radius: 5px 0px 0px 5px;
            width: 12.84rem;
            height: 7.71rem;
        }
        .left {
            display: flex;
            flex-flow: column;
            gap: 0.34rem;
        }
        .info {
            display: flex;
            flex-flow: column;
            gap: 0.43rem;
        }
        .right {
            display: flex;
            flex-flow: row;
            gap: 12.84rem;
        }
    }

    .mobile {
        padding: 2.81rem 2.81rem 4.22rem;
        filter: drop-shadow(0px 4px 42px rgba(0, 0, 0, 0.05));
        border-radius: 5px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background-color: #141314;

        display: flex;
        flex-flow: column;

        .line {
            margin-top: 2.81rem;
        }
        .center {
            margin-top: 2.11rem;
            display: flex;
            flex-flow: row;
            gap: 7rem;
        }
        .bottom {
            margin-top: 2.81rem;
            text-align: left;
        }
    }
}
</style>