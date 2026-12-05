import { describe, expect, it } from 'vitest';
import { createInitialState } from '@/data/initialState';
import { mysteryBoxRewards } from '@/data/nfts';
import { proposals } from '@/data/governance';
import { MAX_AMOUNT } from '@/services/demo/money';
import { isFictionalEmail, isFictionalPhone } from '@/services/demo/contact';
import { validateDemoState } from '@/services/demo/validation';
import type { DemoState } from '@/typing/demo';
import { useDemoStore } from '@/stores/demo';
import { useWalletStore } from '@/stores/wallet';
import { useNFTStore } from '@/stores/nft';
import { useStakingStore } from '@/stores/staking';
import { useLaunchpadStore } from '@/stores/launchpad';
import { useTournamentsStore } from '@/stores/tournaments';
import { useGovernanceStore } from '@/stores/governance';
import { useCoursesList } from '@/stores/courseList';
import { useGuildList } from '@/stores/guildList';
import { useCommentsStore } from '@/stores/comments';
import { useProfileStore } from '@/stores/profile';
import { useUserStore } from '@/stores/user';
import { useCreativeStudioStore } from '@/stores/creativeStudio';

const DAY = 24 * 60 * 60 * 1000;
const inDays = (days: number): string => new Date(Date.now() + days * DAY).toISOString().slice(0, 10);

// A COPY OF THE CURRENT STATE, AS IT IS WRITTEN TO THE STORAGE
const snapshot = (): DemoState => JSON.parse(JSON.stringify(useDemoStore().$state));

// THE FIXTURES CHANGED BY A FUNCTION
const changed = (change: (state: DemoState) => void): DemoState => {
    const state = createInitialState();
    change(state);
    return state;
};

describe('fictional contact details', () => {
    it('accepts only reserved example domains', () => {
        expect(isFictionalEmail('karnaval@example.com')).toBe(true);
        expect(isFictionalEmail('night.owl+cup@mail.example.org')).toBe(true);
        expect(isFictionalEmail('player@studio.test')).toBe(true);
        expect(isFictionalEmail('player@site.example')).toBe(true);
        expect(isFictionalEmail('player@nowhere.invalid')).toBe(true);

        expect(isFictionalEmail('someone@gmail.com')).toBe(false);
        expect(isFictionalEmail('someone@example.com.evil.net')).toBe(false);
        expect(isFictionalEmail('someone@notexample.com')).toBe(false);
        expect(isFictionalEmail('not-an-email')).toBe(false);
    });

    it('accepts only the fictional 555-01xx range', () => {
        expect(isFictionalPhone('+1 202 555 0147')).toBe(true);
        expect(isFictionalPhone('(212) 555-0199')).toBe(true);
        expect(isFictionalPhone('415.555.0100')).toBe(true);

        expect(isFictionalPhone('+1 202 555 1234')).toBe(false);
        expect(isFictionalPhone('+44 20 7946 0000')).toBe(false);
        expect(isFictionalPhone('555 0147')).toBe(false);
    });

    it('rejects real-looking details in the profile', () => {
        const userStore = useUserStore();

        expect(userStore.updateProfile('email', 'someone@gmail.com').ok).toBe(false);
        expect(userStore.updateProfile('phone', '+1 202 555 1234').ok).toBe(false);
        expect(userStore.updateProfile('email', 'night.owl@example.net').ok).toBe(true);
        expect(userStore.updateProfile('phone', '(202) 555-0199').ok).toBe(true);
    });
});

describe('saved state after normal use', () => {
    it('stays valid after every kind of activity', () => {
        const wallet = useWalletStore();
        const nftStore = useNFTStore();
        const stakingStore = useStakingStore();

        expect(wallet.deposit('deposit-1', 900_000).ok).toBe(true);
        expect(nftStore.buy('crystal-owl').ok).toBe(true);
        expect(nftStore.makeOffer('offer-1', 'halo-mokey', 5_000, inDays(3)).ok).toBe(true);
        expect(nftStore.makeOffer('offer-2', 'frost-feather', 7_500, inDays(5)).ok).toBe(true);
        expect(nftStore.cancelOffer('offer-2').ok).toBe(true);
        expect(nftStore.makeOffer('offer-3', 'frost-feather', 8_000, inDays(5)).ok).toBe(true);
        mysteryBoxRewards.forEach(() => expect(nftStore.claimReward(nftStore.getNextReward().id).ok).toBe(true));

        expect(stakingStore.openPosition('stake-1', 'nova', 'fix', 5_000, 30).ok).toBe(true);
        expect(stakingStore.openPosition('stake-2', 'lumen', 'defi', 2_000, 0).ok).toBe(true);
        expect(stakingStore.closePosition('stake-1').ok).toBe(true);
        expect(stakingStore.closePosition('stake-fixture-1').ok).toBe(true);

        expect(useLaunchpadStore().invest('lp-1', 'sky-harbor', 10_000).ok).toBe(true);
        expect(useLaunchpadStore().invest('lp-2', 'sky-harbor', 2_000).ok).toBe(true);
        expect(wallet.withdraw('withdrawal-1', 1_000).ok).toBe(true);
        expect(wallet.donate('donation-1', 500, 'Streamer').ok).toBe(true);

        expect(useTournamentsStore().register('weekend-cup').ok).toBe(true);
        const proposal = proposals[0]!;
        expect(useGovernanceStore().vote(proposal.id, proposal.options[0]!.id).ok).toBe(true);

        const courses = useCoursesList();
        courses.setIsChoosen('tradingBasics');
        Object.assign(courses.draft, { name: 'Alex', age: '25', occupation: 'Student', purpose: 'Learn' });
        expect(courses.enrol().ok).toBe(true);
        expect(courses.completeLesson('web3Basics').ok).toBe(true);

        const guilds = useGuildList();
        guilds.setIsChoosen('night-watch');
        Object.assign(guilds.joinDraft, { purpose: 'Play together', assets: '100', stake: '20' });
        expect(guilds.join().ok).toBe(true);

        expect(useCommentsStore().addComment('card-1', 'A new comment').ok).toBe(true);
        expect(useCommentsStore().addMessage('video-1', 'Hello').ok).toBe(true);
        expect(useProfileStore().addPost('A new post').ok).toBe(true);
        expect(useUserStore().updateProfile('email', 'owl@example.org').ok).toBe(true);
        expect(useCreativeStudioStore().addVideo('upload-1', { title: 'New route', description: 'Short', type: 'Video' }).ok).toBe(true);
        useDemoStore().toggleLike('favorite:crystal-owl');

        expect(validateDemoState(snapshot())).not.toBeNull();
    });

    it('stays valid after offers expire and are released', () => {
        const nftStore = useNFTStore();
        expect(nftStore.makeOffer('offer-1', 'halo-mokey', 5_000, inDays(0)).ok).toBe(true);
        useDemoStore().offers[0]!.expires = inDays(-1);

        nftStore.releaseExpiredOffers();
        expect(validateDemoState(snapshot())).not.toBeNull();
    });
});

describe('rejected saved state', () => {
    it.each<[string, (state: DemoState) => void]>([
        ['a date before the demo existed', state => { state.transactions[0]!.date = Date.UTC(1999, 0, 1); }],
        ['a date in the far future', state => { state.ownedNFTs[0]!.date = Date.now() + 365 * DAY; }],
        ['a staking date that cannot be shown', state => { state.stakingPositions[0]!.date = 9e15; }],
        ['an offer date that does not exist', state => {
            state.transactions.push({ id: 'offer-x-hold', type: 'offer', title: 'Offer', amount: -1_000, fee: 0, date: Date.now() });
            state.offers.push({ id: 'offer-x', nftId: 'halo-mokey', amount: 1_000, expires: '2026-02-31', status: 'active' });
        }],
        ['an unknown item', state => { state.ownedNFTs.push({ id: 'unknown-item', source: 'fixture', date: Date.now() }); }],
        ['an unknown token', state => { state.stakingPositions[0]!.tokenId = 'unknown-token'; }],
        ['a staking term that is not offered', state => { state.stakingPositions[0]!.term = 45; }],
        ['an unknown course', state => { state.enrolments[0]!.courseId = 'unknownCourse'; }],
        ['an unknown vote', state => { state.votes['night-maps'] = 'unknown-option'; }],
        ['more opened boxes than rewards', state => { state.openedBoxes = mysteryBoxRewards.length + 1; }],
        ['an opened box without its reward', state => { state.openedBoxes = 1; }],
        ['a reward without an opened box', state => { state.ownedNFTs.push({ id: mysteryBoxRewards[0]!, source: 'mysteryBox', date: Date.now() }); }],
        ['a reward out of order', state => {
            state.openedBoxes = 1;
            state.ownedNFTs.push({ id: mysteryBoxRewards[1]!, source: 'mysteryBox', date: Date.now() });
        }],
        ['a real email address', state => { state.profile.email = 'someone@gmail.com'; }],
        ['a real-looking phone number', state => { state.profile.phone = '+1 202 555 1234'; }],
        ['an amount above the limit', state => { state.transactions[0]!.amount = MAX_AMOUNT + 1; }],
        ['a negative deposit', state => {
            state.transactions.push({ id: 'deposit-x', type: 'deposit', title: 'Demo deposit', amount: -100, fee: 0, date: Date.now() });
        }],
        ['a bio longer than the form allows', state => { state.profile.bio = 'a'.repeat(181); }],
        ['a purchase without a payment', state => { state.ownedNFTs.push({ id: 'crystal-owl', source: 'purchase', date: Date.now() }); }],
        ['a payment without the item', state => {
            state.transactions.push({ id: 'nft-purchase-crystal-owl', type: 'nft', title: 'Crystal Owl', amount: -1_000, fee: 0, date: Date.now() });
        }],
        ['an offer without its reserved amount', state => {
            state.offers.push({ id: 'offer-x', nftId: 'halo-mokey', amount: 1_000, expires: inDays(2), status: 'active' });
        }],
        ['a cancelled offer that was never released', state => {
            state.transactions.push({ id: 'offer-x-hold', type: 'offer', title: 'Offer', amount: -1_000, fee: 0, date: Date.now() });
            state.offers.push({ id: 'offer-x', nftId: 'halo-mokey', amount: 1_000, expires: inDays(2), status: 'cancelled' });
        }],
        ['an active offer that was also released', state => {
            state.transactions.push({ id: 'offer-x-hold', type: 'offer', title: 'Offer', amount: -1_000, fee: 0, date: Date.now() });
            state.transactions.push({ id: 'offer-x-release', type: 'offer', title: 'Offer', amount: 1_000, fee: 0, date: Date.now() });
            state.offers.push({ id: 'offer-x', nftId: 'halo-mokey', amount: 1_000, expires: inDays(2), status: 'active' });
        }],
        ['a staking position without its payment', state => { state.transactions = state.transactions.filter(item => item.id !== 'stake-fixture-1-open'); }],
        ['a closed position that was never returned', state => { state.stakingPositions[0]!.status = 'closed'; }],
        ['a staking payment without a position', state => { state.stakingPositions = state.stakingPositions.slice(1); }],
        ['a launchpad commitment without payments', state => { state.launchpadApplications.push({ projectId: 'sky-harbor', amount: 1_000, date: Date.now() }); }],
    ])('rejects %s', (_, change) => {
        expect(validateDemoState(changed(change))).toBeNull();
    });

    it('accepts the fixtures themselves', () => {
        expect(validateDemoState(createInitialState())).not.toBeNull();
    });
});
