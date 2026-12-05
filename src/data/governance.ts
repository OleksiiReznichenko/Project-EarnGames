export type ProposalOption = {
    id: string,
    name: string,
    // VOTES OF THE OTHER FICTIONAL PARTICIPANTS
    votes: number,
}

export type Proposal = {
    id: string,
    title: string,
    description: string,
    details: string[],
    options: ProposalOption[],
    timeLeft: { days: string, hours: string, min: string } | null,
    closed: string | null,
}

export const proposals: Proposal[] = [
    {
        id: 'cats',
        title: 'Should Cats be added to EarnGames',
        description: 'A new set of cat characters for the next season. Vote to decide whether the art team should start working on it.',
        details: [
            'The idea came from the community chat, where players shared short clips of their cats reacting to ranked matches. The team collected the most popular suggestions and prepared a concept of five playable characters with their own animations.',
            'If the proposal is accepted, the first two characters will appear in the seasonal update. The remaining ones will follow after the balance check. If it is declined, the team will return to the robot set that was planned earlier.',
        ],
        options: [
            { id: 'cats-yes', name: 'Yes, that is a great idea', votes: 184 },
            { id: 'cats-no', name: 'No, keep the robots', votes: 96 },
            { id: 'cats-later', name: 'Maybe later, finish the maps first', votes: 61 },
        ],
        timeLeft: { days: '12', hours: '14', min: '35' },
        closed: null,
    },
    {
        id: 'weekend-cup',
        title: 'Should the Weekend Cup become a team event',
        description: 'The Weekend Cup is played solo at the moment. The proposal changes it to a tournament for teams of three.',
        details: [
            'Players often ask for a short team tournament. The Weekend Cup already has a fixed schedule, so it is the easiest one to change without moving the rest of the calendar.',
            'Solo players would still have the Daily Tournament. The prize table stays the same and is shared between the members of the team.',
        ],
        options: [
            { id: 'cup-yes', name: 'Yes, make it a team event', votes: 142 },
            { id: 'cup-no', name: 'No, leave it solo', votes: 88 },
            { id: 'cup-both', name: 'Alternate every second week', votes: 170 },
        ],
        timeLeft: { days: '08', hours: '03', min: '20' },
        closed: null,
    },
    {
        id: 'academy-course',
        title: 'Which Academy course should be updated next',
        description: 'Choose the course that will receive new lessons and practical tasks in the next release.',
        details: [
            'Every quarter the Academy team updates one of the courses. Teachers prepared a short list based on the questions students asked most often.',
            'The selected course will receive three new lessons and a practical project. Students who have already enrolled will see them automatically.',
        ],
        options: [
            { id: 'course-web3', name: 'Web 3.0 Basics', votes: 73 },
            { id: 'course-gamedev', name: 'GameDev Training', votes: 119 },
            { id: 'course-creative', name: 'Creatives Training', votes: 102 },
        ],
        timeLeft: { days: '20', hours: '18', min: '05' },
        closed: null,
    },
];

export const pastProposals: Proposal[] = [
    {
        id: 'night-maps',
        title: 'Should night maps be added to Neon Rider',
        description: 'The proposal suggested a separate set of night tracks with their own weather.',
        details: [
            'The vote is over. Night tracks were accepted and are already available in the weekly rotation.',
        ],
        options: [
            { id: 'night-yes', name: 'Yes', votes: 412 },
            { id: 'night-no', name: 'No', votes: 118 },
        ],
        timeLeft: null,
        closed: '2022-11-14',
    },
    {
        id: 'guild-limit',
        title: 'Should the guild limit be raised to sixty members',
        description: 'The proposal suggested larger guilds for the winter league.',
        details: [
            'The vote is over. The limit stays at thirty members, so smaller guilds keep a fair chance in the league.',
        ],
        options: [
            { id: 'limit-yes', name: 'Yes', votes: 204 },
            { id: 'limit-no', name: 'No', votes: 331 },
        ],
        timeLeft: null,
        closed: '2022-10-02',
    },
];

export const getProposalById = (id: string | undefined): Proposal | undefined => {
    return [...proposals, ...pastProposals].find(item => item.id === (id || proposals[0]?.id));
};
