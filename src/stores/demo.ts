import { defineStore } from 'pinia';
import type { DemoState } from '@/typing/demo';
import { createInitialState } from '@/data/initialState';
import { DEMO_STORAGE_KEY, loadDemoState, removeDemoState, saveDemoState } from '@/services/demo/storage';

// SINGLE SOURCE OF THE PERSISTED DEMO DATA, OTHER STORES READ AND CHANGE IT
export const useDemoStore = defineStore('demoStore', {
    state: (): DemoState => loadDemoState() ?? createInitialState(),

    actions: {
        // SAVE EVERY CHANGE, RETURNS A FUNCTION THAT STOPS IT
        startPersistence(): () => void {
            const stop = this.$subscribe((_, state) => saveDemoState(state), { detached: true, flush: 'sync' });

            // KEEP SEVERAL OPENED TABS IN AGREEMENT
            const onStorage = (event: StorageEvent): void => {
                if (event.key !== DEMO_STORAGE_KEY) return;
                const state = event.newValue ? loadDemoState() : createInitialState();
                if (state && JSON.stringify(state) !== JSON.stringify(this.$state)) {
                    this.$patch(current => { Object.assign(current, state); });
                }
            };

            if (typeof window !== 'undefined') window.addEventListener('storage', onStorage);

            return () => {
                stop();
                if (typeof window !== 'undefined') window.removeEventListener('storage', onStorage);
            };
        },
        // RESTORE THE ORIGINAL FICTIONAL DATA
        resetDemo(): void {
            this.$patch(state => { Object.assign(state, createInitialState()); });
            removeDemoState();
        },
        isLiked(key: string): boolean {
            return this.likes.includes(key);
        },
        toggleLike(key: string): void {
            this.likes = this.isLiked(key) ? this.likes.filter(item => item !== key) : [...this.likes, key];
        }
    }
});
