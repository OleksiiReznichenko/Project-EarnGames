// ALL MONEY AMOUNTS ARE STORED AS INTEGER CENTS
type TransactionType =
    'deposit' | 'withdrawal' | 'nft' | 'offer' | 'staking' | 'reward' | 'donation' | 'launchpad';

type Transaction = {
    id: string,
    type: TransactionType,
    title: string,
    amount: number,
    fee: number,
    date: number,
}

type ActionResult = {
    ok: boolean,
    message: string,
}

type DemoProfile = {
    username: string,
    email: string,
    phone: string,
    status: string,
    bio: string,
    avatar: string,
    banner: string,
}

type DemoSettings = {
    language: string,
    country: string,
    timezone: string,
    newsletter: boolean,
    emailNotifications: boolean,
    twoFactor: boolean,
    phoneConfirmed: boolean,
    addressVerified: boolean,
    verified: boolean,
}

type OwnedNFT = {
    id: string,
    source: 'fixture' | 'purchase' | 'mysteryBox',
    date: number,
}

type OfferNFT = {
    id: string,
    nftId: string,
    amount: number,
    expires: string,
    status: 'active' | 'cancelled',
}

type StakingPlan = 'fix' | 'defi';

type StakingPosition = {
    id: string,
    tokenId: string,
    plan: StakingPlan,
    amount: number,
    term: number,
    date: number,
    status: 'active' | 'closed',
}

type CourseEnrolment = {
    courseId: string,
    date: number,
    progress: number,
}

type GuildMembership = {
    id: string,
    name: string,
    role: 'member' | 'founder',
    status: 'member' | 'pending',
    date: number,
}

type LaunchpadApplication = {
    projectId: string,
    amount: number,
    date: number,
}

type DemoComment = {
    id: string,
    name: string,
    replied: string | null,
    comment: string,
    time: string,
    img: string,
    own: boolean,
}

type CommentThread = {
    id: string,
    comments: DemoComment[],
}

type DemoReview = {
    gameId: string,
    rating: number,
    text: string,
    date: string,
}

type StudioVideo = {
    id: string,
    title: string,
    description: string,
    date: string,
    views: number,
    comments: number,
    likes: number,
    type: 'Video' | 'Stream',
    access: 'Public' | 'Private',
}

type BlogPost = {
    id: string,
    text: string,
    date: string,
    likes: number,
}

type StudioSettings = {
    name: string,
    displayName: string,
    country: string,
    city: string,
    description: string,
    linked: string[],
}

type DemoState = {
    profile: DemoProfile,
    settings: DemoSettings,
    walletConnected: boolean,
    transactions: Transaction[],
    ownedNFTs: OwnedNFT[],
    offers: OfferNFT[],
    stakingPositions: StakingPosition[],
    enrolments: CourseEnrolment[],
    tournamentRegistrations: string[],
    votes: Record<string, string>,
    guilds: GuildMembership[],
    launchpadApplications: LaunchpadApplication[],
    ambassadorApplied: boolean,
    commentThreads: Record<string, CommentThread[]>,
    chatMessages: Record<string, DemoComment[]>,
    reviews: DemoReview[],
    likes: string[],
    studioVideos: StudioVideo[],
    studioSettings: StudioSettings,
    posts: BlogPost[],
    openedBoxes: number,
}

export type {
    ActionResult,
    BlogPost,
    CommentThread,
    CourseEnrolment,
    DemoComment,
    DemoProfile,
    DemoReview,
    DemoSettings,
    DemoState,
    GuildMembership,
    LaunchpadApplication,
    OfferNFT,
    OwnedNFT,
    StakingPlan,
    StakingPosition,
    StudioSettings,
    StudioVideo,
    Transaction,
    TransactionType,
}
