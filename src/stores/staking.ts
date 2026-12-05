import { defineStore } from 'pinia';
import type { ActionResult, StakingPlan, StakingPosition } from '@/typing/demo';
import { STAKING_QUOTA, formatRate, getIllustrativeReward, getTokenById } from '@/data/staking';
import { formatMoney, isValidAmount } from '@/services/demo/money';
import { useDemoStore } from '@/stores/demo';
import { useWalletStore } from '@/stores/wallet';

const DAY = 24 * 60 * 60 * 1000;

type Navigation = {
    id: number,
    to: string,
    name: string,
    isActive: boolean
}
interface State {
  navigation: Navigation[],
  isModalOpen: boolean,
  selectedTokenId: string,
}

export const useStakingStore = defineStore('stakingStore', {
  state: (): State => ({
    navigation: [
        {   id: 1,
            to: 'fix-staking',
            name: 'FIX Staking',
            isActive: true,
        },
        {   id: 2,
            to: 'defi-staking',
            name: 'DeFi staking',
            isActive: false,
        },
    ],
    isModalOpen: false,
    selectedTokenId: 'woo',
  }),

  getters: {
    activePlan: (state): StakingPlan => state.navigation[1]?.isActive ? 'defi' : 'fix',
    activePositions: (): StakingPosition[] => useDemoStore().stakingPositions.filter(item => item.status === 'active'),
  },

  actions: {
    setActiveTab(to: string): void {
        this.$state.navigation.forEach((item: Navigation) => {
            item.isActive = item.to === to;
        });
    },
    openModal(tokenId: string): void {
        this.$state.selectedTokenId = tokenId;
        this.$state.isModalOpen = true;
    },
    closeModal(): void {
        this.$state.isModalOpen = false;
    },
    getPositions(plan: StakingPlan): StakingPosition[] {
        return this.activePositions.filter(item => item.plan === plan);
    },
    getRemainingQuota(tokenId: string): number {
        const used = this.activePositions
        .filter(item => item.tokenId === tokenId)
        .reduce((sum, item) => sum + item.amount, 0);
        return Math.max(0, STAKING_QUOTA - used);
    },
    // HOW MANY FULL DAYS THE POSITION IS OPENED
    getDays(position: StakingPosition): number {
        const days = Math.max(0, Math.floor((Date.now() - position.date) / DAY));
        return position.plan === 'fix' ? Math.min(days, position.term) : days;
    },
    // POSITION AS A LIST OF NAMED VALUES FOR TABLES AND CARDS
    describePosition(position: StakingPosition): { name: string, logo: string, values: { key: string, value: string }[] } {
        const token = getTokenById(position.tokenId);
        const values = [
            { key: 'Total amount', value: `$ ${formatMoney(position.amount)}` },
            { key: 'Illustrative APR', value: token ? formatRate(token.apr[position.plan]) : '-' },
            { key: 'Date of subscription', value: new Date(position.date).toISOString().slice(0, 10) },
            { key: 'Blocking period', value: position.plan === 'fix' ? `${position.term} days` : 'Flexible' },
            { key: 'Accrual days', value: `${this.getDays(position)} days` },
            { key: 'Illustrative reward', value: `$ ${formatMoney(this.getReward(position))}` },
            { key: 'Operation', value: 'Close' },
        ];
        return { name: token?.name ?? position.tokenId, logo: token?.logo ?? '', values };
    },
    // ILLUSTRATIVE ONLY, IT IS NEVER ADDED TO THE BALANCE
    getReward(position: StakingPosition): number {
        const token = getTokenById(position.tokenId);
        return token ? getIllustrativeReward(position.amount, token.apr[position.plan], this.getDays(position)) : 0;
    },
    openPosition(operationId: string, tokenId: string, plan: StakingPlan, amount: number | null, term: number): ActionResult {
        const demoStore = useDemoStore();
        const token = getTokenById(tokenId);

        if (!token) return { ok: false, message: 'This token is not available.' };
        if (demoStore.stakingPositions.some(item => item.id === operationId)) {
            return { ok: false, message: 'This operation has already been completed.' };
        }
        if (!isValidAmount(amount)) return { ok: false, message: 'Enter a valid amount.' };
        if (amount < token.min) return { ok: false, message: `The minimum amount is $ ${formatMoney(token.min)}.` };
        if (amount > this.getRemainingQuota(tokenId)) return { ok: false, message: 'The amount is above your personal quota.' };
        if (plan === 'fix' && !token.terms.includes(term)) return { ok: false, message: 'Choose one of the terms.' };

        const result = useWalletStore().applyTransaction({
            id: `${operationId}-open`,
            type: 'staking',
            title: `Staking, ${token.name}`,
            amount: -amount,
            fee: 0,
        });
        if (!result.ok) return result;

        demoStore.stakingPositions.push({
            id: operationId,
            tokenId,
            plan,
            amount,
            term: plan === 'fix' ? term : 0,
            date: Date.now(),
            status: 'active',
        });
        return { ok: true, message: `$ ${formatMoney(amount)} staked in ${token.name}. Demo funds only.` };
    },
    // THE WHOLE AMOUNT RETURNS TO THE BALANCE, ILLUSTRATIVE REWARDS DO NOT
    closePosition(id: string): ActionResult {
        const position = useDemoStore().stakingPositions.find(item => item.id === id && item.status === 'active');
        if (!position) return { ok: false, message: 'This position is already closed.' };

        const result = useWalletStore().applyTransaction({
            id: `${id}-close`,
            type: 'staking',
            title: `Staking closed, ${getTokenById(position.tokenId)?.name ?? 'token'}`,
            amount: position.amount,
            fee: 0,
        });
        if (!result.ok) return result;

        position.status = 'closed';
        return { ok: true, message: `$ ${formatMoney(position.amount)} returned to the demo balance.` };
    }
  }
});
