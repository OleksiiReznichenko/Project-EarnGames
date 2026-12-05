import { describe, expect, it } from 'vitest';
import { MAX_AMOUNT, formatMoney, isValidAmount, parseMoney } from '@/services/demo/money';
import { useDemoStore } from '@/stores/demo';
import { useWalletStore, WITHDRAWAL_FEE } from '@/stores/wallet';

describe('money helpers', () => {
    it.each([
        ['10', 1000],
        ['10.5', 1050],
        ['10,05', 1005],
        ['0.01', 1],
        ['1000000', 100_000_000],
    ])('parses %s', (value, cents) => {
        expect(parseMoney(value)).toBe(cents);
    });

    it.each(['', '0', '-5', 'abc', '1.234', '1e3', '10 000', '1000001', 'NaN'])('rejects %s', value => {
        expect(parseMoney(value)).toBeNull();
    });

    it('formats cents without floating point errors', () => {
        expect(formatMoney(10)).toBe('0.10');
        expect(formatMoney(123_456)).toBe('1,234.56');
        expect(formatMoney(-250)).toBe('-2.50');
        expect(formatMoney(1 + 2)).toBe('0.03');
    });

    it('checks amounts', () => {
        expect(isValidAmount(1)).toBe(true);
        expect(isValidAmount(0)).toBe(false);
        expect(isValidAmount(1.5)).toBe(false);
        expect(isValidAmount(null)).toBe(false);
    });
});

describe('wallet', () => {
    it('derives the balance from the transactions', () => {
        const walletStore = useWalletStore();
        const sum = useDemoStore().transactions.reduce((total, item) => total + item.amount, 0);

        expect(walletStore.balance).toBe(sum);
        expect(walletStore.balanceText).toBe('1,000.00');
    });

    it('adds a deposit and records it', () => {
        const walletStore = useWalletStore();
        const result = walletStore.deposit('deposit-1', 5_000);

        expect(result.ok).toBe(true);
        expect(walletStore.balance).toBe(105_000);
        expect(walletStore.transactions[0]).toMatchObject({ id: 'deposit-1', type: 'deposit', amount: 5_000 });
    });

    it('takes the fee together with a withdrawal', () => {
        const walletStore = useWalletStore();
        walletStore.withdraw('withdrawal-1', 10_000);

        expect(walletStore.balance).toBe(100_000 - 10_000 - WITHDRAWAL_FEE);
        expect(walletStore.transactions[0]).toMatchObject({ fee: WITHDRAWAL_FEE, amount: -(10_000 + WITHDRAWAL_FEE) });
    });

    it.each([null, 0, -100, 1.5, 200_000_000])('rejects the amount %s', amount => {
        const walletStore = useWalletStore();

        expect(walletStore.deposit('deposit-bad', amount).ok).toBe(false);
        expect(walletStore.withdraw('withdrawal-bad', amount).ok).toBe(false);
        expect(walletStore.balance).toBe(100_000);
    });

    it('does not allow spending more than the balance', () => {
        const walletStore = useWalletStore();

        const result = walletStore.withdraw('withdrawal-big', 100_000);
        expect(result.ok).toBe(false);
        expect(result.message).toMatch(/not enough/i);
        expect(walletStore.balance).toBe(100_000);

        expect(walletStore.withdraw('withdrawal-max', walletStore.getMaxWithdrawal()).ok).toBe(true);
        expect(walletStore.balance).toBe(0);
    });

    it('limits the maximal withdrawal to one valid operation', () => {
        const walletStore = useWalletStore();

        expect(walletStore.deposit('deposit-large-1', MAX_AMOUNT).ok).toBe(true);
        expect(walletStore.deposit('deposit-large-2', MAX_AMOUNT).ok).toBe(true);

        const max = walletStore.getMaxWithdrawal();
        expect(max).toBe(MAX_AMOUNT - WITHDRAWAL_FEE);
        expect(walletStore.withdraw('withdrawal-above-max', max + 1).ok).toBe(false);
        expect(walletStore.withdraw('withdrawal-at-max', max).ok).toBe(true);
    });

    it('applies the same operation only once', () => {
        const walletStore = useWalletStore();

        expect(walletStore.deposit('deposit-twice', 1_000).ok).toBe(true);
        expect(walletStore.deposit('deposit-twice', 1_000).ok).toBe(false);
        expect(walletStore.donate('deposit-twice', 1_000, 'mwoodo').ok).toBe(false);
        expect(walletStore.balance).toBe(101_000);
    });

    it('connects only the local demo wallet', () => {
        const walletStore = useWalletStore();

        expect(walletStore.isConnected).toBe(false);
        walletStore.connect();
        expect(walletStore.isConnected).toBe(true);
        walletStore.disconnect();
        expect(walletStore.isConnected).toBe(false);
    });
});
