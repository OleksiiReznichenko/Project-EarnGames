import { games } from '@/data/games';

export type Tournament = {
    id: string,
    name: string,
    gameId: string,
    start: string,
    date: string,
    rules: string,
    time: string,
    matches: number,
    participants: number,
    // FICTIONAL PRIZES, DOLLARS
    prizes: [number, number, number],
    isFinished: boolean,
}

export const tournaments: Tournament[] = [
    {
        id: 'daily-owlrise',
        name: 'Daily Tournament',
        gameId: 'owlrise',
        start: '20 September - start at 16:00',
        date: '20/09/2022',
        rules: 'One match, the longest survival time wins',
        time: '70 min',
        matches: 1,
        participants: 126,
        prizes: [1000, 500, 100],
        isFinished: false,
    },
    {
        id: 'weekend-cup',
        name: 'Weekend Cup',
        gameId: 'neon-rider',
        start: '24 September - start at 12:00',
        date: '24/09/2022',
        rules: 'Three races, points are added together',
        time: '90 min',
        matches: 3,
        participants: 88,
        prizes: [1500, 700, 300],
        isFinished: false,
    },
    {
        id: 'guild-night',
        name: 'Guild Night',
        gameId: 'guild-siege',
        start: '27 September - start at 19:00',
        date: '27/09/2022',
        rules: 'Two rounds, attack and defence',
        time: '120 min',
        matches: 2,
        participants: 60,
        prizes: [2000, 900, 400],
        isFinished: false,
    },
    {
        id: 'autumn-open',
        name: 'Autumn Open',
        gameId: 'owlrise',
        start: '15 September - finished',
        date: '15/09/2022',
        rules: 'One match, the longest survival time wins',
        time: '70 min',
        matches: 1,
        participants: 140,
        prizes: [1000, 500, 100],
        isFinished: true,
    },
];

export const getTournamentById = (id: string | undefined): Tournament | undefined => tournaments.find(item => item.id === id);

// GAMES THAT HAVE AT LEAST ONE TOURNAMENT
export const tournamentGames = games.filter(game => tournaments.some(item => item.gameId === game.id));
