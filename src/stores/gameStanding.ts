import { defineStore } from 'pinia'
import { useDemoStore } from '@/stores/demo';

export interface gameStanding {
    playerID: number,
    participant: string,
    matches: number,
    time: string,
    deaths: number,
    isPastWinner: boolean
}

// ID OF THE DEMO USER IN EVERY TABLE
export const MY_PLAYER_ID = 1234;

const players: gameStanding[] = [
    { playerID: 0, participant: 'Mr. Niceguy', matches: 5, time: '12:47', deaths: 0, isPastWinner: false },
    { playerID: 1, participant: 'Gohar', matches: 2, time: '12:47', deaths: 4, isPastWinner: false },
    { playerID: 2, participant: 'Surfside', matches: 6, time: '12:47', deaths: 13, isPastWinner: false },
    { playerID: 3, participant: 'Reshala Helex', matches: 7, time: '12:48', deaths: 23, isPastWinner: true },
    { playerID: 4, participant: 'Mwoodo', matches: 5, time: '12:48', deaths: 3, isPastWinner: false },
    { playerID: 5, participant: 'Night Owl', matches: 5, time: '12:48', deaths: 0, isPastWinner: false },
    { playerID: 6, participant: 'Turbo Fox', matches: 5, time: '12:48', deaths: 0, isPastWinner: false },
];

export const useGameStanding = defineStore('gameStanding', {
    actions: {
        // TABLE OF THE TOURNAMENT, THE DEMO USER IS SHOWN AFTER JOINING
        getStanding(tournamentId: string): gameStanding[] {
            const isRegistered = useDemoStore().tournamentRegistrations.includes(tournamentId);
            const me: gameStanding = {
                playerID: MY_PLAYER_ID,
                participant: useDemoStore().profile.username,
                matches: 0,
                time: '--:--',
                deaths: 0,
                isPastWinner: false,
            };
            return isRegistered ? [...players, me] : players;
        }
    }
});
