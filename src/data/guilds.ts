export type Guild = {
    id: string,
    guildName: string,
    victories: number,
    TVL: number,
    revenue: number,
}

export const guilds: Guild[] = [
    { id: 'gamers-guild', guildName: 'Gamers Guild', victories: 100, TVL: 100, revenue: 10000 },
    { id: 'pirate-guild', guildName: 'Pirate Guild', victories: 87, TVL: 20003, revenue: 12450 },
    { id: 'the-best-guild', guildName: 'The Best Guild', victories: 164, TVL: 100, revenue: 13242 },
    { id: 'silent-hunters', guildName: 'Silent Hunters', victories: 1234, TVL: 6400, revenue: 10000 },
    { id: 'metal-gamers', guildName: 'Metal Gamers', victories: 230, TVL: 875, revenue: 9300 },
    { id: 'some-gamers', guildName: 'Some Gamers', victories: 42, TVL: 310, revenue: 4100 },
    { id: 'night-watch', guildName: 'Night Crew', victories: 318, TVL: 1480, revenue: 15800 },
];
