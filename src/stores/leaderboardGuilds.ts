import { defineStore } from 'pinia';
import { useDemoStore } from '@/stores/demo';

interface leaderboardInfo {
    guildName: string,
    playerName: string
}

interface leaderboardSection {
    ActiveGuild: leaderboardInfo[],
    FormingGuilds: leaderboardInfo[],
    closedGuilds: leaderboardInfo[],
}

const createList = (pairs: [string, string][]): leaderboardInfo[] => pairs.map(([guildName, playerName]) => ({ guildName, playerName }));

export const useLeaderboardGuild = defineStore('leaderboardGuild', {

    state: (): leaderboardSection => ({
        ActiveGuild: createList([
            ['Silent Hunters', 'Mr. Niceguy'],
            ['Night Crew', 'Turbo Fox'],
            ['Metal Gamers', 'Gohar'],
            ['The Best Guild', 'Surfside'],
            ['Gamers Guild', 'Reshala Helex'],
            ['Pirate Guild', 'Mwoodo'],
            ['Some Gamers', 'Night Owl'],
        ]),
        FormingGuilds: createList([
            ['Owl Watch', 'Lumen'],
            ['Rally Club', 'Paper Plane'],
            ['Deep Signal', 'Iron Choir'],
        ]),
        closedGuilds: createList([
            ['Old Guard', 'Retired Hero'],
            ['Autumn Riders', 'Late Leaf'],
            ['First Wave', 'Early Bird'],
        ]),
    }),

    actions: {
        getActiveGuildInfo(): leaderboardInfo[] {
            return this.$state.ActiveGuild;
        },
        // GUILDS CREATED IN THE DEMO ARE FORMING TOO
        getFormingGuildsInfo(): leaderboardInfo[] {
            const demoStore = useDemoStore();
            const own = demoStore.guilds
                .filter(item => item.role === 'founder')
                .map(item => ({ guildName: item.name, playerName: demoStore.profile.username }));
            return [...own, ...this.$state.FormingGuilds];
        },
        getClosedGuildsInfo(): leaderboardInfo[] {
            return this.$state.closedGuilds;
        },   
    },
});
