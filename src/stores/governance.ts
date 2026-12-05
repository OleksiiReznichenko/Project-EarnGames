import { defineStore } from 'pinia'
import type { ActionResult } from '@/typing/demo';
import { getProposalById, proposals } from '@/data/governance';
import { useDemoStore } from '@/stores/demo';

export type Vote = {
    id: string,
    name: string,
    votes: number,
    percent: number,
    isVoted: boolean,
}

interface State {
    activeProposalId: string,
    // OPTIONS THAT ARE CHOSEN BUT NOT CONFIRMED YET
    selected: Record<string, string>,
}

export const useGovernanceStore = defineStore('governanceStore', {
  state: (): State => ({
    activeProposalId: 'cats',
    selected: {},
  }),

  getters: {
    votesAmount: (): number => Object.keys(useDemoStore().votes).filter(id => getProposalById(id)).length,
    activeIndex: (state): number => Math.max(0, proposals.findIndex(item => item.id === state.activeProposalId)),
  },

  actions: {
    setActiveProposal(id: string): void {
        this.activeProposalId = id;
    },
    getVote(proposalId: string): string | undefined {
        const vote = useDemoStore().votes[proposalId];
        return getProposalById(proposalId)?.options.some(item => item.id === vote) ? vote : undefined;
    },
    // TOTALS ARE ALWAYS CALCULATED, SO ONE USER CAN NEVER BE COUNTED TWICE
    getOptions(proposalId: string): Vote[] {
        const proposal = getProposalById(proposalId);
        if (!proposal) return [];

        const own = this.getVote(proposalId);
        const total = this.getTotal(proposalId);

        return proposal.options.map(item => {
            const votes = item.votes + (own === item.id ? 1 : 0);
            return {
                id: item.id,
                name: item.name,
                votes,
                percent: total ? Math.round(votes / total * 100) : 0,
                isVoted: own ? own === item.id : this.selected[proposalId] === item.id,
            };
        });
    },
    getTotal(proposalId: string): number {
        const base = getProposalById(proposalId)?.options.reduce((sum, item) => sum + item.votes, 0) ?? 0;
        return base + (this.getVote(proposalId) ? 1 : 0);
    },
    // CHOOSE AN OPTION BEFORE CONFIRMATION
    setActiveVote(proposalId: string, optionId: string): void {
        if (this.getVote(proposalId)) return;
        if (this.selected[proposalId] === optionId) {
            delete this.selected[proposalId];
            return;
        }
        this.selected[proposalId] = optionId;
    },
    vote(proposalId: string, optionId: string | undefined): ActionResult {
        const proposal = getProposalById(proposalId);

        if (!proposal || proposal.closed) return { ok: false, message: 'This vote is closed.' };
        if (this.getVote(proposalId)) return { ok: false, message: 'You have already voted on this proposal.' };
        if (!optionId || !proposal.options.some(item => item.id === optionId)) {
            return { ok: false, message: 'Choose one of the options first.' };
        }

        useDemoStore().votes[proposalId] = optionId;
        delete this.selected[proposalId];
        return { ok: true, message: 'Your vote is counted.' };
    }
  }
});
