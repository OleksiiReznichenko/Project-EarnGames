import { defineStore } from 'pinia';
import type { ActionResult, Transaction } from '@/typing/demo';
import { MAX_AMOUNT, formatMoney, isValidAmount } from '@/services/demo/money';
import { useDemoStore } from '@/stores/demo';
import { useNFTStore } from '@/stores/nft';

// FICTIONAL NETWORK FEE, 0.07
export const WITHDRAWAL_FEE = 7;

let operationCounter = 0;

// ONE IDENTIFIER PER USER INTENTION, REPEATED SUBMITS KEEP THE SAME IDENTIFIER.
// THE RANDOM PART KEEPS IDENTIFIERS OF TWO OPENED TABS APART
export const createOperationId = (prefix: string): string => {
    operationCounter += 1;
    return `${prefix}-${Date.now().toString(36)}-${operationCounter}-${Math.random().toString(36).slice(2, 8)}`;
};

export const useWalletStore = defineStore('walletStore', {
    getters: {
        transactions: (): Transaction[] => {
            return [...useDemoStore().transactions].sort((a, b) => b.date - a.date);
        },
        // CENTS
        balance: (): number => useDemoStore().transactions.reduce((sum, item) => sum + item.amount, 0),
        balanceText(): string {
            return formatMoney(this.balance);
        },
        isConnected: (): boolean => useDemoStore().walletConnected,
    },

    actions: {
        // THE ONLY PLACE WHERE THE DEMO BALANCE IS CHANGED
        applyTransaction(data: Omit<Transaction, 'date'>): ActionResult {
            const demoStore = useDemoStore();

            if (demoStore.transactions.some(item => item.id === data.id)) {
                return { ok: false, message: 'This operation has already been completed.' };
            }
            if (!Number.isSafeInteger(data.amount) || data.amount === 0 || Math.abs(data.amount) > MAX_AMOUNT) {
                return { ok: false, message: 'Enter a valid amount.' };
            }
            // EXPIRED OFFERS RETURN THEIR RESERVED AMOUNT BEFORE ANYTHING IS SPENT
            if (data.amount < 0) useNFTStore().releaseExpiredOffers();
            if (data.amount < 0 && this.balance + data.amount < 0) {
                return { ok: false, message: 'Not enough demo funds.' };
            }

            demoStore.transactions.push({ ...data, date: Date.now() });
            return { ok: true, message: 'Done.' };
        },
        deposit(operationId: string, amount: number | null): ActionResult {
            if (!isValidAmount(amount)) return { ok: false, message: 'Enter a valid amount.' };

            const result = this.applyTransaction({ id: operationId, type: 'deposit', title: 'Demo deposit', amount, fee: 0 });
            return result.ok ? { ok: true, message: `$ ${formatMoney(amount)} added to the demo balance.` } : result;
        },
        withdraw(operationId: string, amount: number | null): ActionResult {
            if (!isValidAmount(amount)) return { ok: false, message: 'Enter a valid amount.' };

            const result = this.applyTransaction({
                id: operationId,
                type: 'withdrawal',
                title: 'Demo withdrawal',
                amount: -(amount + WITHDRAWAL_FEE),
                fee: WITHDRAWAL_FEE,
            });
            return result.ok ? { ok: true, message: `$ ${formatMoney(amount)} withdrawn from the demo balance.` } : result;
        },
        donate(operationId: string, amount: number | null, receiver: string): ActionResult {
            if (!isValidAmount(amount)) return { ok: false, message: 'Enter a valid amount.' };

            const result = this.applyTransaction({
                id: operationId,
                type: 'donation',
                title: `Donation to ${receiver}`,
                amount: -amount,
                fee: 0,
            });
            return result.ok ? { ok: true, message: `$ ${formatMoney(amount)} sent to ${receiver}. Demo funds only.` } : result;
        },
        // MAXIMUM AMOUNT THAT CAN BE WITHDRAWN TOGETHER WITH THE FEE, ONE OPERATION IS LIMITED TO MAX_AMOUNT
        getMaxWithdrawal(): number {
            return Math.min(MAX_AMOUNT - WITHDRAWAL_FEE, Math.max(0, this.balance - WITHDRAWAL_FEE));
        },
        connect(): void {
            useDemoStore().walletConnected = true;
        },
        disconnect(): void {
            useDemoStore().walletConnected = false;
        }
    }
});
