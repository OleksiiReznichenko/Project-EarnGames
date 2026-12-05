export type Project = {
    id: string,
    name: string,
    shortDescription: string,
    description: string,
    endTime: string,
    // ILLUSTRATIVE RATE, HUNDREDTHS OF A PERCENT
    apy: number,
    participants: number,
    totalStaked: number,
    totalRewards: number,
    poolRewards: number,
    token: string,
    // MAXIMUM DEMO COMMITMENT, CENTS
    limit: number,
    created: string,
}

const details: [string, string, string, string, number, number][] = [
    ['sky-harbor', 'Sky Harbor', 'City builder above the clouds', '2023-05-29', 250, 1248],
    ['ink-and-echo', 'Ink and Echo', 'Puzzle story drawn by hand', '2023-03-14', 310, 940],
    ['rally-99', 'Rally 99', 'Short races with friends', '2023-04-02', 180, 2105],
    ['deep-signal', 'Deep Signal', 'Underwater exploration', '2023-02-20', 420, 612],
    ['tiny-kingdoms', 'Tiny Kingdoms', 'Strategy for five minutes', '2023-06-11', 275, 1830],
    ['moon-market', 'Moon Market', 'Trading game on a quiet station', '2023-05-08', 225, 701],
    ['paper-planes', 'Paper Planes', 'Relaxed flying adventure', '2023-01-30', 150, 455],
    ['iron-choir', 'Iron Choir', 'Rhythm action with robots', '2023-07-01', 365, 1377],
    ['forest-codes', 'Forest Codes', 'Programming puzzles for beginners', '2023-03-27', 205, 818],
];

export const projects: Project[] = details.map(([id, name, shortDescription, endTime, apy, participants], index) => ({
    id,
    name,
    shortDescription,
    description: `${shortDescription}. The project is looking for early players who want to test the first build and help the team choose the next features. Every number on this page is fictional.`,
    endTime,
    apy,
    participants,
    totalStaked: participants * 64,
    totalRewards: participants * 51,
    poolRewards: participants * 4,
    token: 'EG Token',
    limit: 100_000,
    created: `2022-${String(12 - index).padStart(2, '0')}-04`,
}));

export const getProjectById = (id: string | undefined): Project | undefined => projects.find(item => item.id === id);

// FROM 1248 TO 1 248
export const formatNumber = (value: number): string => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
