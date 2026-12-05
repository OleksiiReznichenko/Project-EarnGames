import { onMounted, onUnmounted, type Ref } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { needsRebuild, readWindowSize, type WindowSize } from './scrollBreakpoints';

// SHORTER PINNED SECTIONS WHEN LESS MOTION IS PREFERRED
const REDUCED_MOTION_DISTANCE = .5;

const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// SCROLL FOLLOWS THE USER DIRECTLY WHEN LESS MOTION IS PREFERRED
export const getScrub = (): number | true => {
    return prefersReducedMotion() ? true : 1;
};

// SCROLL DISTANCE OF A PINNED TIMELINE, IN PIXELS OR PERCENT OF THE TRIGGER
export const getScrollDistance = (value: number): number => {
    return Math.round(prefersReducedMotion() ? value * REDUCED_MOTION_DISTANCE : value);
};

// CREATE A SCROLL TIMELINE INSIDE THE PAGE, REBUILD IT ON RESIZE AND CLEAN IT ON LEAVE
export const useScrollAnimation = (
    root: Ref<HTMLElement | null>,
    build: () => gsap.core.Timeline | void,
    onResize?: () => void,
): void => {
    let ctx: gsap.Context | null = null;
    let main: ScrollTrigger | undefined;
    let size: WindowSize | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const create = (): void => {
        if (!root.value) return;

        ctx = gsap.context(() => {
            main = build()?.scrollTrigger;
        }, root.value);
        size = readWindowSize();
    };

    // KEEP THE SAME POINT OF THE ANIMATION AFTER THE REBUILD
    const rebuild = (): void => {
        const scroll = window.scrollY;
        const previous = main ? { start: main.start, end: main.end, progress: main.progress } : null;

        ctx?.revert();
        create();
        ScrollTrigger.refresh();

        if (!previous || !main) return;

        let target = scroll;
        if (scroll >= previous.end) {
            target = main.end + (scroll - previous.end);
        } else if (scroll > previous.start) {
            target = main.start + previous.progress * (main.end - main.start);
        }
        window.scrollTo(0, target);
    };

    // REBUILD AFTER THE RESIZE ENDS, WHEN A BREAKPOINT OF THE TIMELINES IS CROSSED OR THE SIZE CHANGED A LOT
    const handleResize = (): void => {
        onResize?.();
        clearTimeout(timer);
        timer = setTimeout(() => {
            const isTouchScreen = window.matchMedia('(pointer: coarse)').matches;
            if (!size || needsRebuild(size, readWindowSize(), isTouchScreen)) rebuild();
        }, 250);
    };

    onMounted(() => {
        create();
        window.addEventListener('resize', handleResize);
    });

    onUnmounted(() => {
        clearTimeout(timer);
        window.removeEventListener('resize', handleResize);
        ctx?.revert();
        ctx = null;
        main = undefined;
        size = null;
    });
};
