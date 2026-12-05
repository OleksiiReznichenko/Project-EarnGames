import { beforeEach, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';

// SIMPLE IN-MEMORY STORAGE, THE TESTS RUN WITHOUT A BROWSER
class MemoryStorage implements Storage {
    private data = new Map<string, string>();

    get length(): number {
        return this.data.size;
    }

    clear(): void {
        this.data.clear();
    }

    getItem(key: string): string | null {
        return this.data.get(key) ?? null;
    }

    key(index: number): string | null {
        return [...this.data.keys()][index] ?? null;
    }

    removeItem(key: string): void {
        this.data.delete(key);
    }

    setItem(key: string, value: string): void {
        this.data.set(key, String(value));
    }
}

vi.stubGlobal('localStorage', new MemoryStorage());

beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
});
