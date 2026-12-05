import { nextTick, onUnmounted, watch, type Ref } from 'vue';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

type DialogOptions = {
    // FULL SCREEN OVERLAYS STOP THE PAGE BEHIND THEM FROM SCROLLING
    lockScroll?: boolean,
    // THE ELEMENT THAT RECEIVES FOCUS FIRST, OTHERWISE THE FIRST FOCUSABLE ONE
    initialFocus?: string,
    // CLOSE WHEN THIS MEDIA QUERY STARTS TO MATCH, FOR OVERLAYS THAT EXIST ONLY ON PHONES
    closeOnMedia?: string,
};

// KEYBOARD SUPPORT FOR MODALS: FOCUS INSIDE, ESCAPE TO CLOSE, FOCUS BACK ON CLOSE.
// WORKS FOR MODALS THAT STAY IN THE PAGE AND FOR OVERLAYS THAT ARE CREATED ALREADY OPENED
export const useDialog = (
    isOpen: Ref<boolean>,
    container: Ref<HTMLElement | null>,
    close: () => void,
    options: DialogOptions = {},
): void => {
    let previous: HTMLElement | null = null;
    let isActive = false;
    let focusTimer: ReturnType<typeof setTimeout> | undefined;
    let previousOverflow: string | null = null;
    let media: MediaQueryList | null = null;

    const getFocusable = (): HTMLElement[] => {
        return Array.from(container.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
            .filter(item => item.offsetParent !== null);
    };

    const handleKeydown = (event: KeyboardEvent): void => {
        if (event.key === 'Escape') {
            event.stopPropagation();
            close();
            return;
        }
        if (event.key !== 'Tab') return;

        const items = getFocusable();
        const first = items[0];
        const last = items[items.length - 1];
        if (!first || !last) return;

        if (!container.value?.contains(document.activeElement)) {
            event.preventDefault();
            first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    const handleMedia = (event: MediaQueryListEvent): void => {
        if (event.matches) close();
    };

    // THE DIALOG FADES IN, SO FOCUS IS REPEATED UNTIL IT IS VISIBLE
    const focusFirst = (attempt: number = 0): void => {
        focusTimer = undefined;
        if (!isActive || container.value?.contains(document.activeElement)) return;

        const preferred = options.initialFocus ? container.value?.querySelector<HTMLElement>(options.initialFocus) : null;
        (preferred ?? getFocusable()[0])?.focus();

        if (attempt < 10 && !container.value?.contains(document.activeElement)) {
            focusTimer = setTimeout(() => focusFirst(attempt + 1), 50);
        }
    };

    const activate = async (): Promise<void> => {
        if (isActive) return;
        isActive = true;
        previous = document.activeElement as HTMLElement | null;
        document.addEventListener('keydown', handleKeydown);

        if (options.lockScroll) {
            previousOverflow = document.documentElement.style.overflow;
            document.documentElement.style.overflow = 'hidden';
        }
        if (options.closeOnMedia) {
            media = window.matchMedia(options.closeOnMedia);
            media.addEventListener('change', handleMedia);
        }

        await nextTick();
        focusFirst();
    };

    const deactivate = (): void => {
        if (!isActive) return;
        isActive = false;

        clearTimeout(focusTimer);
        focusTimer = undefined;
        document.removeEventListener('keydown', handleKeydown);
        media?.removeEventListener('change', handleMedia);
        media = null;

        if (previousOverflow !== null) {
            document.documentElement.style.overflow = previousOverflow;
            previousOverflow = null;
        }
        if (previous?.isConnected) previous.focus();
        previous = null;
    };

    watch(isOpen, open => {
        if (open) void activate();
        else deactivate();
    }, { immediate: true });

    onUnmounted(deactivate);
};
