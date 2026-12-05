import { defineStore } from 'pinia';
import type { ActionResult } from '@/typing/demo';
import { getTournamentById, tournaments, type Tournament } from '@/data/tournaments';
import { useDemoStore } from '@/stores/demo';

interface State {
    activeGameId: string | null,
}

export const useTournamentsStore = defineStore('tournamentsStore', {
    state: (): State => ({
        activeGameId: null,
    }),

    getters: {
        list: (state): Tournament[] => {
            return tournaments.filter(item => !state.activeGameId || item.gameId === state.activeGameId);
        },
        registered: (): Tournament[] => {
            return tournaments.filter(item => useDemoStore().tournamentRegistrations.includes(item.id));
        },
    },

    actions: {
        setActiveGame(id: string | null): void {
            this.activeGameId = id;
        },
        isRegistered(id: string): boolean {
            return useDemoStore().tournamentRegistrations.includes(id);
        },
        // OTHER PARTICIPANTS ARE FICTIONAL, THE USER IS ADDED TO THEM
        getParticipants(tournament: Tournament): number {
            return tournament.participants + (this.isRegistered(tournament.id) ? 1 : 0);
        },
        register(id: string): ActionResult {
            const tournament = getTournamentById(id);

            if (!tournament) return { ok: false, message: 'This tournament does not exist.' };
            if (tournament.isFinished) return { ok: false, message: 'This tournament has already finished.' };
            if (this.isRegistered(id)) return { ok: false, message: 'You have already joined this tournament.' };

            useDemoStore().tournamentRegistrations.push(id);
            return { ok: true, message: `You have joined ${tournament.name}.` };
        },
        leave(id: string): ActionResult {
            const demoStore = useDemoStore();

            if (!this.isRegistered(id) || getTournamentById(id)?.isFinished) {
                return { ok: false, message: 'You cannot leave this tournament.' };
            }

            demoStore.tournamentRegistrations = demoStore.tournamentRegistrations.filter(item => item !== id);
            return { ok: true, message: 'You have left the tournament.' };
        }
    }
});
