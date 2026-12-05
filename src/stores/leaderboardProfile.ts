import { defineStore } from 'pinia';

interface leaderboardInfo {
    img: string,
    name: string,
    number: number,
    text: string,
}

interface leaderboardSection {
    Players: leaderboardInfo[],
    Guilds: leaderboardInfo[],
    NFTs: leaderboardInfo[],
    Academy: leaderboardInfo[],
}

// FICTIONAL RATINGS, THE NUMBERS GO DOWN FROM THE FIRST PLACE
const createList = (names: string[], img: string, first: number, step: number, text: string): leaderboardInfo[] => {
    return names.map((name, index) => ({ img, name, number: first - index * step, text }));
};

export const useLeaderboardProfile = defineStore('leaderboardProfile', {
    state: (): leaderboardSection => ({
        Players: createList(
            ['Mr. Niceguy', 'Gohar', 'Surfside', 'Reshala Helex', 'Mwoodo', 'Night Owl', 'Turbo Fox', 'Lumen', 'Paper Plane', 'Iron Choir'],
            '/img/Leaderboard/profile-pic.jpg', 3988, 187, 'points'),
        Guilds: createList(
            ['Silent Hunters', 'Night Crew', 'Metal Gamers', 'The Best Guild', 'Gamers Guild', 'Pirate Guild', 'Some Gamers', 'Owl Watch', 'Rally Club', 'Deep Signal'],
            '/img/Leaderboard/guild.jpg', 1234, 91, 'victories'),
        NFTs: createList(
            ['Captain', 'Night Rider', 'Volt Blade', 'Turbo Fox', 'Crystal Owl', 'Dawn Keeper', 'Mokey', 'Frost Feather', 'Drifter', 'Hero Ticket'],
            '/img/Leaderboard/academy3.jpg', 412, 31, 'trades'),
        Academy: createList(
            ['Web 3.0 Developer', 'GameDev Training', 'Creatives Training', 'Gameplay Training', 'Web 3.0 Basics', 'Trading Basics', 'Mwoodo', 'Gohar', 'Surfside', 'Lumen'],
            '/img/Leaderboard/academy1.jpg', 980, 64, 'students'),
    }),

    actions: {
        getPlayersInfo(): leaderboardInfo[] {
            return this.$state.Players;
        },
        getGuildsInfo(): leaderboardInfo[] {
            return this.$state.Guilds;
        },
        getNFTsInfo(): leaderboardInfo[] {
            return this.$state.NFTs;
        },
        getAcademyInfo(): leaderboardInfo[] {
            return this.$state.Academy;
        },
    },
});
