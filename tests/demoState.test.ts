import { describe, expect, it } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { createInitialState } from '@/data/initialState';
import { DEMO_STORAGE_KEY, DEMO_STORAGE_VERSION, loadDemoState, saveDemoState } from '@/services/demo/storage';
import { validateDemoState } from '@/services/demo/validation';
import { useDemoStore } from '@/stores/demo';
import { useWalletStore } from '@/stores/wallet';

const NOW = Date.UTC(2026, 0, 15);

// A FRESH APPLICATION THAT READS WHATEVER IS IN THE STORAGE
const restart = () => {
    setActivePinia(createPinia());
    return useDemoStore();
};

describe('demo state', () => {
    it('starts from the same fictional fixtures', () => {
        const first = createInitialState(NOW);
        const second = createInitialState(NOW);

        expect(first).toEqual(second);
        expect(first.transactions.reduce((sum, item) => sum + item.amount, 0)).toBe(100_000);
        expect(validateDemoState(first)).not.toBeNull();
    });

    it('uses the fixtures when nothing is saved', () => {
        const demoStore = useDemoStore();

        expect(demoStore.profile.username).toBe('Karna.Val');
        expect(useWalletStore().balance).toBe(100_000);
    });

    it('saves changes and restores them after a restart', () => {
        const demoStore = useDemoStore();
        const stop = demoStore.startPersistence();

        useWalletStore().deposit('deposit-test', 2_500);
        demoStore.profile.username = 'Night Owl';
        stop();

        const restored = restart();
        expect(restored.profile.username).toBe('Night Owl');
        expect(useWalletStore().balance).toBe(102_500);
    });

    it('does not keep saving after persistence is stopped', () => {
        const demoStore = useDemoStore();
        const stop = demoStore.startPersistence();
        stop();

        demoStore.profile.username = 'Not saved';
        expect(localStorage.getItem(DEMO_STORAGE_KEY)).toBeNull();
    });

    it.each([
        ['malformed JSON', '{"version": 1, "state": '],
        ['an outdated version', JSON.stringify({ version: DEMO_STORAGE_VERSION + 1, state: createInitialState(NOW) })],
        ['a missing field', JSON.stringify({ version: DEMO_STORAGE_VERSION, state: { ...createInitialState(NOW), transactions: undefined } })],
        ['a wrong type', JSON.stringify({ version: DEMO_STORAGE_VERSION, state: { ...createInitialState(NOW), openedBoxes: 'three' } })],
        ['a fractional amount', JSON.stringify({ version: DEMO_STORAGE_VERSION, state: { ...createInitialState(NOW), transactions: [{ id: 'a', type: 'deposit', title: 'x', amount: 10.5, fee: 0, date: NOW }] } })],
        ['a negative balance', JSON.stringify({ version: DEMO_STORAGE_VERSION, state: { ...createInitialState(NOW), transactions: [{ id: 'a', type: 'withdrawal', title: 'x', amount: -100, fee: 0, date: NOW }] } })],
        ['duplicate transactions', JSON.stringify({ version: DEMO_STORAGE_VERSION, state: { ...createInitialState(NOW), transactions: [{ id: 'a', type: 'deposit', title: 'x', amount: 100, fee: 0, date: NOW }, { id: 'a', type: 'deposit', title: 'x', amount: 100, fee: 0, date: NOW }] } })],
        ['an external image', JSON.stringify({ version: DEMO_STORAGE_VERSION, state: { ...createInitialState(NOW), profile: { ...createInitialState(NOW).profile, avatar: 'https://example.com/a.png' } } })],
        ['a plain string', JSON.stringify('state')],
    ])('recovers from %s', (_, value) => {
        localStorage.setItem(DEMO_STORAGE_KEY, value);

        expect(loadDemoState()).toBeNull();
        const demoStore = restart();
        expect(demoStore.profile.username).toBe('Karna.Val');
        expect(useWalletStore().balance).toBe(100_000);
    });

    it('reset restores the original data and clears the storage', () => {
        const demoStore = useDemoStore();
        const stop = demoStore.startPersistence();

        useWalletStore().withdraw('withdrawal-test', 10_000);
        demoStore.votes.cats = 'cats-yes';
        demoStore.openedBoxes = 2;
        demoStore.resetDemo();
        stop();

        expect(useWalletStore().balance).toBe(100_000);
        expect(demoStore.votes.cats).toBeUndefined();
        expect(demoStore.openedBoxes).toBe(0);
        expect(localStorage.getItem(DEMO_STORAGE_KEY)).toBeNull();
    });

    it('keeps working when the storage is not available', () => {
        const original = globalThis.localStorage;
        Object.defineProperty(globalThis, 'localStorage', { get: () => { throw new Error('blocked'); }, configurable: true });

        try {
            expect(loadDemoState()).toBeNull();
            expect(() => saveDemoState(createInitialState(NOW))).not.toThrow();
        } finally {
            Object.defineProperty(globalThis, 'localStorage', { value: original, configurable: true, writable: true });
        }
    });
});
