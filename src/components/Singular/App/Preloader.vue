<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { gsap } from 'gsap';

// THE PRELOADER IS CLOSED EVEN IF SOME RESOURCES ARE STILL LOADING OR HAVE FAILED
const MAX_LOADING_TIME = 3800;

const preloader = ref<HTMLElement | null>(null);
const animationFinishedIndicator = ref<boolean>(false);
const isHidden = ref<boolean>(false);

let isFinished = false;
let timeout: ReturnType<typeof setTimeout> | undefined;
let ctx: gsap.Context | null = null;

// UNLOCK PAGE SCROLLING
const unlock = (): void => {
    document.documentElement.classList.remove('is-loading');
};

// END PRELOADER ANIMATION AND CLOSE IT, ONLY ONCE
const finish = (): void => {
    if (isFinished) return;
    isFinished = true;

    clearTimeout(timeout);
    window.removeEventListener('load', finish);
    animationFinishedIndicator.value = true;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !preloader.value) {
        isHidden.value = true;
        unlock();
        return;
    }

    ctx = gsap.context(() => {
        gsap.timeline({ onComplete: () => { isHidden.value = true; } })
        .to('.text', { duration: .4, color: 'white', ease: 'linear' }, 0)
        .to('.description', { duration: .4, opacity: 1, ease: 'linear', delay: .5 }, 0)
        .to(preloader.value, { duration: .4, autoAlpha: 0, ease: 'linear', delay: 1 }, 0)
        .call(unlock, [], 1);
    }, preloader.value);
};

onMounted(() => {
    timeout = setTimeout(finish, MAX_LOADING_TIME);

    // CLOSE PRELOADER IF PAGE IS LOADED
    if (document.readyState === 'complete') {
        finish();
    } else {
        window.addEventListener('load', finish);
    }
});

onUnmounted(() => {
    clearTimeout(timeout);
    window.removeEventListener('load', finish);
    ctx?.revert();
    unlock();
});
</script>

<template>
    <div v-if="!isHidden" ref="preloader" :class="{'animation': !animationFinishedIndicator}" class="preloader" aria-hidden="true">
        <div class="center">
            <h1 class="title">
                <span class="text first">EARN</span>
                <span class="text second">GAMES</span>
            </h1>
            <span class="description">Play and learn</span>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.preloader.animation {

    .center {

        .title {

            .text.first {
                &::before {
                    animation: textFilling 1.25s .25s linear forwards;
                }
            }

            .text.second {
                &::before {
                    animation: textFilling 1.5s 1.5s linear forwards;
                }
            }
        }

        .description {
            animation: toOpacity .3s 3s linear forwards;
        }
    }
}
.preloader {
    @include flex-center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: var(--app-height);
    z-index: 1000000;
    background-image: var(--gradient-purple);

    .center {
        display: flex;
        align-items: center;
        flex-direction: column;

        .title {
            font-weight: 400;
            display: flex;
            align-items: center;

            .text {
                display: inline-block;
                font-family: Delirium;
                font-size: 18rem !important;
                color: transparent;
                -webkit-text-stroke: 1px white;
                position: relative;
                transition: all .2s;

                &::before {
                    font-family: inherit;
                    height: 100%;
                    display: block;
                    position: absolute;
                    top: 0;
                    left: 0;

                    color: white;
                    overflow: hidden;

                    width: 0%;
                }
            }

            .text.first {
                margin-right: 1.25rem;

                &::before {
                    content: "EARN";
                }
            }

            .text.second {
                &::before {
                    content: "GAMES";
                }
            }
        }

        .description {
            display: inline-block;
            margin-top: -2rem;
            opacity: 0;
        }
    }
}

@keyframes textFilling {
  0% {
    width: 0%;
  }
  100% {
    width: 100%;
  }
}

@keyframes toOpacity {
  100% {
    opacity: 1;
  }
}
</style>