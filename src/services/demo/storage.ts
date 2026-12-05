import type { DemoState } from '@/typing/demo';
import { validateDemoState } from './validation';

export const DEMO_STORAGE_KEY = 'earn-games-demo';
export const DEMO_STORAGE_VERSION = 1;

const getStorage = (): Storage | null => {
    try {
        return globalThis.localStorage ?? null;
    } catch {
        // STORAGE IS BLOCKED BY THE BROWSER
        return null;
    }
};

// GET SAVED STATE, NULL IF IT IS MISSING, MALFORMED OR OUTDATED
export const loadDemoState = (): DemoState | null => {
    try {
        const raw = getStorage()?.getItem(DEMO_STORAGE_KEY);
        if (!raw) return null;

        const data: unknown = JSON.parse(raw);
        if (typeof data !== 'object' || data === null) return null;

        const { version, state } = data as { version?: unknown, state?: unknown };
        if (version !== DEMO_STORAGE_VERSION) return null;

        return validateDemoState(state);
    } catch {
        return null;
    }
};

export const saveDemoState = (state: DemoState): void => {
    try {
        getStorage()?.setItem(DEMO_STORAGE_KEY, JSON.stringify({ version: DEMO_STORAGE_VERSION, state }));
    } catch {
        // STORAGE IS FULL OR UNAVAILABLE, KEEP WORKING WITHOUT PERSISTENCE
    }
};

export const removeDemoState = (): void => {
    try {
        getStorage()?.removeItem(DEMO_STORAGE_KEY);
    } catch {
        // NOTHING TO REMOVE
    }
};
