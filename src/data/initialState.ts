import type { CommentThread, DemoComment, DemoState } from '@/typing/demo';

const DAY = 24 * 60 * 60 * 1000;
const COMMENT_IMAGE = '/img/GameCommentUser.png';

const createComment = (id: string, name: string, replied: string | null, comment: string): DemoComment => ({
    id,
    name,
    replied,
    comment,
    time: 'Yesterday at 17:06',
    img: COMMENT_IMAGE,
    own: false,
});

// THREADS UNDER POSTS AND REVIEWS THAT HAVE NO COMMENTS OF THEIR OWN YET
export const createDefaultThreads = (): CommentThread[] => [
    {
        id: 'thread-1',
        comments: [
            createComment('thread-1-1', 'Reshala Helex', null, 'What do you think about the new season?'),
            createComment('thread-1-2', 'Gohar', 'Reshala Helex', 'The maps are much better this time.'),
        ],
    },
    {
        id: 'thread-2',
        comments: [
            createComment('thread-2-1', 'Surfside', null, 'Does anyone need a third player for the cup?'),
            createComment('thread-2-2', 'Mwoodo', 'Surfside', 'Count me in, I am free on Saturday.'),
        ],
    },
];

export const createDefaultMessages = (): DemoComment[] => [
    createComment('message-1', 'Reshala Helex', null, 'Hello everyone, good to see you here.'),
    createComment('message-2', 'Gohar', null, 'Is the recording going to be available later?'),
    createComment('message-3', 'Mwoodo', null, 'Yes, with all the slides.'),
    createComment('message-4', 'Surfside', null, 'The part about filters was really useful.'),
    createComment('message-5', 'Reshala Helex', null, 'Waiting for the next topic.'),
    createComment('message-6', 'Gohar', null, 'Same here, please talk about navigation.'),
];

// ORIGINAL FICTIONAL STATE OF THE DEMO
export const createInitialState = (now: number = Date.now()): DemoState => ({
    profile: {
        username: 'Karna.Val',
        email: 'karnaval@example.com',
        phone: '+1 202 555 0147',
        status: 'Ambassador',
        bio: 'Collects owls, rides at night and never misses the Weekend Cup.',
        avatar: '/img/user/avatar.png',
        banner: '/img/user/profileBanner.jpg',
    },
    settings: {
        language: 'English',
        country: 'Serbia',
        timezone: 'UTC +1',
        newsletter: false,
        emailNotifications: true,
        twoFactor: false,
        phoneConfirmed: false,
        addressVerified: false,
        verified: false,
    },
    walletConnected: false,
    // BALANCE IS THE SUM OF ALL TRANSACTIONS, 1 000.00 AT THE START
    transactions: [
        { id: 'fixture-1', type: 'deposit', title: 'Demo deposit', amount: 150_000, fee: 0, date: now - 40 * DAY },
        { id: 'fixture-2', type: 'nft', title: 'Drifter', amount: -4550, fee: 0, date: now - 32 * DAY },
        { id: 'stake-fixture-1-open', type: 'staking', title: 'Staking, Woo', amount: -30_000, fee: 0, date: now - 21 * DAY },
        { id: 'fixture-4', type: 'deposit', title: 'Demo deposit', amount: 20_000, fee: 0, date: now - 9 * DAY },
        { id: 'stake-fixture-2-open', type: 'staking', title: 'Staking, AXS', amount: -25_000, fee: 0, date: now - 6 * DAY },
        { id: 'fixture-6', type: 'withdrawal', title: 'Demo withdrawal', amount: -10_450, fee: 450, date: now - 2 * DAY },
    ],
    ownedNFTs: [
        { id: 'halo-drifter', source: 'fixture', date: now - 32 * DAY },
    ],
    offers: [],
    stakingPositions: [
        { id: 'stake-fixture-1', tokenId: 'woo', plan: 'fix', amount: 30_000, term: 90, date: now - 21 * DAY, status: 'active' },
        { id: 'stake-fixture-2', tokenId: 'axs', plan: 'defi', amount: 25_000, term: 0, date: now - 6 * DAY, status: 'active' },
    ],
    enrolments: [
        { courseId: 'web3Basics', date: now - 18 * DAY, progress: 25 },
    ],
    tournamentRegistrations: ['autumn-open'],
    votes: {
        'night-maps': 'night-yes',
    },
    guilds: [],
    launchpadApplications: [],
    ambassadorApplied: false,
    commentThreads: {},
    chatMessages: {},
    reviews: [],
    likes: [],
    studioVideos: [
        { id: 'studio-1', title: 'Night city, full route', description: 'One lap without cuts', date: '2022-09-15', views: 1000, comments: 15, likes: 84, type: 'Video', access: 'Public' },
        { id: 'studio-2', title: 'Owlrise starter guide', description: 'For new players', date: '2022-10-02', views: 2480, comments: 23, likes: 190, type: 'Video', access: 'Public' },
        { id: 'studio-3', title: 'Evening stream recording', description: 'Three ranked matches', date: '2022-10-19', views: 860, comments: 41, likes: 72, type: 'Stream', access: 'Public' },
        { id: 'studio-4', title: 'How I plan a race', description: 'Maps and notes', date: '2022-11-05', views: 1315, comments: 9, likes: 110, type: 'Video', access: 'Public' },
        { id: 'studio-5', title: 'Draft of a new intro', description: 'Visible only to you', date: '2022-11-28', views: 12, comments: 0, likes: 1, type: 'Video', access: 'Private' },
    ],
    studioSettings: {
        name: 'Karna Val',
        displayName: 'Karna.Val',
        country: 'Serbia',
        city: 'Belgrade',
        description: 'Guides, short races and calm streams.',
        linked: [],
    },
    posts: [
        { id: 'post-1', text: 'Finished the Autumn Open in third place. Thanks to everyone who watched, the final lap was the longest minute of the year.', date: '2022-12-02', likes: 128 },
        { id: 'post-2', text: 'New guide is ready. This time about calm starts: how to spend the first ten minutes of a match and not lose the second tower.', date: '2022-11-24', likes: 96 },
        { id: 'post-3', text: 'Collecting ideas for the next stream. Races, builds or a talk about guilds?', date: '2022-11-11', likes: 54 },
    ],
    openedBoxes: 0,
});
