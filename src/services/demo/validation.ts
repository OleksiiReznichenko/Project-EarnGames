import type { DemoState, OwnedNFT, Transaction } from '@/typing/demo';
import { NFTStatus } from '@/typing/game';
import { getNFTById, marketNFTs, mysteryBoxRewards } from '@/data/nfts';
import { STAKING_QUOTA, getTokenById, stakingTokens } from '@/data/staking';
import { getProjectById } from '@/data/projects';
import { getCourseById } from '@/data/courses';
import { getTournamentById } from '@/data/tournaments';
import { pastProposals, proposals } from '@/data/governance';
import { games } from '@/data/games';
import { MAX_AMOUNT, isValidAmount } from './money';
import { isFictionalEmail, isFictionalPhone } from './contact';

type Check = (value: unknown) => boolean;

const isString: Check = value => typeof value === 'string' && value.length <= 5000;
const isBoolean: Check = value => typeof value === 'boolean';
const isInteger: Check = value => Number.isSafeInteger(value);
const isPositive: Check = value => Number.isSafeInteger(value) && (value as number) > 0;
const isNotNegative: Check = value => Number.isSafeInteger(value) && (value as number) >= 0;
const isOneOf = (...options: string[]): Check => value => options.includes(value as string);
const isNullable = (check: Check): Check => value => value === null || check(value);

const isObject = (value: unknown): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
};

const isShape = (shape: Record<string, Check>): Check => value => {
    return isObject(value) && Object.entries(shape).every(([key, check]) => check(value[key]));
};

const isListOf = (check: Check): Check => value => Array.isArray(value) && value.length <= 2000 && value.every(check);

const isRecordOf = (check: Check): Check => value => isObject(value) && Object.values(value).every(check);

// LIST WITHOUT DUPLICATES BY THE GIVEN KEY
const isUniqueListOf = (check: Check, key: string): Check => value => {
    if (!isListOf(check)(value)) return false;
    const ids = (value as Record<string, unknown>[]).map(item => item[key]);
    return new Set(ids).size === ids.length;
};

const isLocalImage: Check = value => isString(value) && /^\/(img|svg)\/[\w./-]+$/.test(value as string);

const isComment = isShape({
    id: isString,
    name: isString,
    replied: isNullable(isString),
    comment: isString,
    time: isString,
    img: isLocalImage,
    own: isBoolean,
});

const isState = isShape({
    profile: isShape({
        username: isString,
        email: isString,
        phone: isString,
        status: isString,
        bio: isString,
        avatar: isLocalImage,
        banner: isLocalImage,
    }),
    settings: isShape({
        language: isString,
        country: isString,
        timezone: isString,
        newsletter: isBoolean,
        emailNotifications: isBoolean,
        twoFactor: isBoolean,
        phoneConfirmed: isBoolean,
        addressVerified: isBoolean,
        verified: isBoolean,
    }),
    walletConnected: isBoolean,
    transactions: isUniqueListOf(isShape({
        id: isString,
        type: isOneOf('deposit', 'withdrawal', 'nft', 'offer', 'staking', 'reward', 'donation', 'launchpad'),
        title: isString,
        amount: isInteger,
        fee: isNotNegative,
        date: isInteger,
    }), 'id'),
    ownedNFTs: isUniqueListOf(isShape({
        id: isString,
        source: isOneOf('fixture', 'purchase', 'mysteryBox'),
        date: isInteger,
    }), 'id'),
    offers: isUniqueListOf(isShape({
        id: isString,
        nftId: isString,
        amount: isPositive,
        expires: isString,
        status: isOneOf('active', 'cancelled'),
    }), 'id'),
    stakingPositions: isUniqueListOf(isShape({
        id: isString,
        tokenId: isString,
        plan: isOneOf('fix', 'defi'),
        amount: isPositive,
        term: isNotNegative,
        date: isInteger,
        status: isOneOf('active', 'closed'),
    }), 'id'),
    enrolments: isUniqueListOf(isShape({
        courseId: isString,
        date: isInteger,
        progress: value => isNotNegative(value) && (value as number) <= 100,
    }), 'courseId'),
    tournamentRegistrations: isListOf(isString),
    votes: isRecordOf(isString),
    guilds: isUniqueListOf(isShape({
        id: isString,
        name: isString,
        role: isOneOf('member', 'founder'),
        status: isOneOf('member', 'pending'),
        date: isInteger,
    }), 'id'),
    launchpadApplications: isUniqueListOf(isShape({
        projectId: isString,
        amount: isPositive,
        date: isInteger,
    }), 'projectId'),
    ambassadorApplied: isBoolean,
    commentThreads: isRecordOf(isListOf(isShape({
        id: isString,
        comments: isListOf(isComment),
    }))),
    chatMessages: isRecordOf(isListOf(isComment)),
    reviews: isUniqueListOf(isShape({
        gameId: isString,
        rating: value => isPositive(value) && (value as number) <= 5,
        text: isString,
        date: isString,
    }), 'gameId'),
    likes: isListOf(isString),
    studioVideos: isUniqueListOf(isShape({
        id: isString,
        title: isString,
        description: isString,
        date: isString,
        views: isNotNegative,
        comments: isNotNegative,
        likes: isNotNegative,
        type: isOneOf('Video', 'Stream'),
        access: isOneOf('Public', 'Private'),
    }), 'id'),
    studioSettings: isShape({
        name: isString,
        displayName: isString,
        country: isString,
        city: isString,
        description: isString,
        linked: isListOf(isString),
    }),
    posts: isUniqueListOf(isShape({
        id: isString,
        text: isString,
        date: isString,
        likes: isNotNegative,
    }), 'id'),
    openedBoxes: isNotNegative,
});

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// RULES BETWEEN FIELDS, THE SAME LIMITS AS IN THE ACTIONS THAT CHANGE THE STATE

const DAY = 24 * 60 * 60 * 1000;
// THE DEMO HAS NO EVENTS BEFORE THIS DATE, LATER ONES MAY BE A DAY AHEAD BECAUSE OF THE DEVICE CLOCK
const MIN_DATE = Date.UTC(2020, 0, 1);
const MAX_COMMENT_LENGTH = 500;
const MAX_POST_LENGTH = 1000;
const MAX_BIO_LENGTH = 180;
const MAX_STUDIO_TITLE_LENGTH = 80;

// SIGN OF THE AMOUNT FOR EVERY KIND OF TRANSACTION
const AMOUNT_SIGNS: Record<Transaction['type'], 1 | -1 | 0> = {
    deposit: 1,
    reward: 1,
    withdrawal: -1,
    nft: -1,
    donation: -1,
    launchpad: -1,
    // RESERVED AND RELEASED OR OPENED AND CLOSED
    offer: 0,
    staking: 0,
};

const isDateInRange = (date: number, now: number): boolean => date >= MIN_DATE && date <= now + DAY;

const isCalendarDate = (value: string): boolean => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const time = Date.parse(`${value}T00:00:00Z`);
    return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value;
};

const hasTransaction = (byId: Map<string, Transaction>, id: string, type: Transaction['type'], amount: number): boolean => {
    const item = byId.get(id);
    return !!item && item.type === type && item.amount === amount;
};

const areDatesValid = (state: DemoState, now: number): boolean => {
    const dates = [
        ...state.transactions.map(item => item.date),
        ...state.ownedNFTs.map(item => item.date),
        ...state.stakingPositions.map(item => item.date),
        ...state.enrolments.map(item => item.date),
        ...state.guilds.map(item => item.date),
        ...state.launchpadApplications.map(item => item.date),
    ];
    return dates.every(date => isDateInRange(date, now)) && state.offers.every(item => isCalendarDate(item.expires));
};

const areTextsValid = (state: DemoState): boolean => {
    const comments = [
        ...Object.values(state.commentThreads).flatMap(threads => threads.flatMap(thread => thread.comments)),
        ...Object.values(state.chatMessages).flat(),
    ];
    return /^[\p{L}\p{N}._ -]{2,24}$/u.test(state.profile.username)
        && state.profile.bio.length <= MAX_BIO_LENGTH
        && isFictionalEmail(state.profile.email)
        && isFictionalPhone(state.profile.phone)
        && comments.every(item => item.comment.length <= MAX_COMMENT_LENGTH)
        && state.posts.every(item => item.text.length <= MAX_POST_LENGTH)
        && state.studioVideos.every(item => item.title.length <= MAX_STUDIO_TITLE_LENGTH);
};

const areTransactionsValid = (state: DemoState): boolean => {
    return state.transactions.every(item => {
        if (item.amount === 0 || Math.abs(item.amount) > MAX_AMOUNT || item.fee > MAX_AMOUNT) return false;
        const sign = AMOUNT_SIGNS[item.type];
        return sign === 0 || Math.sign(item.amount) === sign;
    });
};

// BOUGHT ITEMS AND BOX REWARDS EXIST, EVERY PURCHASE HAS ITS PAYMENT AND THE BOX GIVES ITS REWARDS IN ORDER
const areItemsValid = (state: DemoState, byId: Map<string, Transaction>): boolean => {
    const marketIds = new Set(marketNFTs.map(item => item.id));
    const isMarketItem = (item: OwnedNFT): boolean => item.source !== 'mysteryBox' && marketIds.has(item.id);
    const isReward = (item: OwnedNFT): boolean => item.source === 'mysteryBox' && mysteryBoxRewards.includes(item.id);
    if (!state.ownedNFTs.every(item => isMarketItem(item) || isReward(item))) return false;

    const purchasesPaid = state.ownedNFTs
        .filter(item => item.source === 'purchase')
        .every(item => hasTransaction(byId, `nft-purchase-${item.id}`, 'nft', -(getNFTById(item.id)?.price ?? NaN)));
    const paymentsOwned = state.transactions
        .filter(item => item.id.startsWith('nft-purchase-'))
        .every(item => state.ownedNFTs.some(owned => owned.source === 'purchase' && `nft-purchase-${owned.id}` === item.id));
    if (!purchasesPaid || !paymentsOwned) return false;

    if (state.openedBoxes > mysteryBoxRewards.length) return false;
    const rewards = state.ownedNFTs.filter(item => item.source === 'mysteryBox').map(item => item.id).sort();
    return rewards.join() === mysteryBoxRewards.slice(0, state.openedBoxes).sort().join();
};

// EVERY OFFER HOLDS ITS AMOUNT, A CANCELLED ONE ALSO RELEASED IT, ONE ACTIVE OFFER PER ITEM
const areOffersValid = (state: DemoState, byId: Map<string, Transaction>): boolean => {
    const active = state.offers.filter(item => item.status === 'active').map(item => item.nftId);
    if (new Set(active).size !== active.length) return false;

    const offersPaid = state.offers.every(offer => {
        const nft = marketNFTs.find(item => item.id === offer.nftId);
        if (!nft || nft.status !== NFTStatus.AUCTION || !isValidAmount(offer.amount)) return false;
        if (!hasTransaction(byId, `${offer.id}-hold`, 'offer', -offer.amount)) return false;
        return offer.status === 'cancelled'
            ? hasTransaction(byId, `${offer.id}-release`, 'offer', offer.amount)
            : !byId.has(`${offer.id}-release`);
    });
    const recordsMatched = state.transactions
        .filter(item => item.type === 'offer')
        .every(item => state.offers.some(offer => item.id === `${offer.id}-hold` || item.id === `${offer.id}-release`));
    return offersPaid && recordsMatched;
};

// EVERY POSITION WAS PAID WHEN OPENED AND RETURNED WHEN CLOSED, WITHIN THE MINIMUM, TERMS AND QUOTA OF ITS TOKEN
const areStakingPositionsValid = (state: DemoState, byId: Map<string, Transaction>): boolean => {
    const positionsValid = state.stakingPositions.every(position => {
        const token = getTokenById(position.tokenId);
        if (!token || position.amount < token.min || position.amount > STAKING_QUOTA) return false;
        if (position.plan === 'fix' ? !token.terms.includes(position.term) : position.term !== 0) return false;
        if (!hasTransaction(byId, `${position.id}-open`, 'staking', -position.amount)) return false;
        return position.status === 'closed'
            ? hasTransaction(byId, `${position.id}-close`, 'staking', position.amount)
            : !byId.has(`${position.id}-close`);
    });
    const quotaKept = stakingTokens.every(token => state.stakingPositions
        .filter(item => item.tokenId === token.id && item.status === 'active')
        .reduce((sum, item) => sum + item.amount, 0) <= STAKING_QUOTA);
    const recordsMatched = state.transactions
        .filter(item => item.type === 'staking')
        .every(item => state.stakingPositions.some(position => item.id === `${position.id}-open` || item.id === `${position.id}-close`));
    return positionsValid && quotaKept && recordsMatched;
};

// LAUNCHPAD COMMITMENTS STAY UNDER THE LIMIT OF THE PROJECT AND MATCH THEIR PAYMENTS
const areLaunchpadApplicationsValid = (state: DemoState): boolean => {
    return state.launchpadApplications.every(application => {
        const project = getProjectById(application.projectId);
        if (!project || application.amount > project.limit) return false;
        const paid = state.transactions
            .filter(item => item.type === 'launchpad' && item.title === project.name)
            .reduce((sum, item) => sum - item.amount, 0);
        return paid === application.amount;
    }) && state.transactions
        .filter(item => item.type === 'launchpad')
        .every(item => state.launchpadApplications.some(application => getProjectById(application.projectId)?.name === item.title));
};

// COURSES, TOURNAMENTS, VOTES AND REVIEWS POINT TO EXISTING CONTENT
const areReferencesValid = (state: DemoState): boolean => {
    const allProposals = [...proposals, ...pastProposals];
    return state.enrolments.every(item => !!getCourseById(item.courseId))
        && state.tournamentRegistrations.every(id => !!getTournamentById(id))
        && new Set(state.tournamentRegistrations).size === state.tournamentRegistrations.length
        && Object.entries(state.votes).every(([proposalId, optionId]) => allProposals
            .find(item => item.id === proposalId)?.options.some(option => option.id === optionId))
        && state.reviews.every(item => games.some(game => game.id === item.gameId));
};

// RETURN THE STATE ONLY IF EVERY FIELD OF IT CAN BE TRUSTED
export const validateDemoState = (value: unknown, now: number = Date.now()): DemoState | null => {
    if (!isState(value)) return null;

    const state = value as DemoState;
    const balance = state.transactions.reduce((sum, item) => sum + item.amount, 0);
    if (!Number.isSafeInteger(balance) || balance < 0) return null;

    const byId = new Map(state.transactions.map(item => [item.id, item]));
    const isValid = areDatesValid(state, now)
        && areTextsValid(state)
        && areTransactionsValid(state)
        && areItemsValid(state, byId)
        && areOffersValid(state, byId)
        && areStakingPositionsValid(state, byId)
        && areLaunchpadApplicationsValid(state)
        && areReferencesValid(state);

    return isValid ? state : null;
};
