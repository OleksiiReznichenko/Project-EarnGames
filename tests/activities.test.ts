import { describe, expect, it } from 'vitest';
import { STAKING_QUOTA, getIllustrativeReward } from '@/data/staking';
import { proposals } from '@/data/governance';
import { useDemoStore } from '@/stores/demo';
import { useWalletStore } from '@/stores/wallet';
import { useStakingStore } from '@/stores/staking';
import { useGovernanceStore } from '@/stores/governance';
import { useCoursesList } from '@/stores/courseList';
import { useGuildList } from '@/stores/guildList';
import { useTournamentsStore } from '@/stores/tournaments';
import { useLaunchpadStore } from '@/stores/launchpad';

describe('staking', () => {
    it('opens and closes a position with the same balance in both directions', () => {
        const stakingStore = useStakingStore();
        const walletStore = useWalletStore();

        expect(stakingStore.openPosition('stake-1', 'woo', 'fix', 10_000, 90).ok).toBe(true);
        expect(walletStore.balance).toBe(90_000);
        expect(stakingStore.getPositions('fix').map(item => item.id)).toContain('stake-1');

        expect(stakingStore.closePosition('stake-1').ok).toBe(true);
        expect(stakingStore.closePosition('stake-1').ok).toBe(false);
        expect(walletStore.balance).toBe(100_000);
        expect(stakingStore.getPositions('fix').map(item => item.id)).not.toContain('stake-1');
    });

    it('does not open the same position twice', () => {
        const stakingStore = useStakingStore();

        expect(stakingStore.openPosition('stake-2', 'axs', 'defi', 5_000, 0).ok).toBe(true);
        expect(stakingStore.openPosition('stake-2', 'axs', 'defi', 5_000, 0).ok).toBe(false);
        expect(useWalletStore().balance).toBe(95_000);
    });

    it('validates amount, term, quota and balance', () => {
        const stakingStore = useStakingStore();

        expect(stakingStore.openPosition('a', 'woo', 'fix', 100, 30).ok).toBe(false);
        expect(stakingStore.openPosition('b', 'woo', 'fix', 10_000, 45).ok).toBe(false);
        expect(stakingStore.openPosition('c', 'unknown', 'fix', 10_000, 30).ok).toBe(false);
        expect(stakingStore.openPosition('d', 'woo', 'fix', STAKING_QUOTA, 30).ok).toBe(false);
        expect(stakingStore.openPosition('e', 'nova', 'fix', 150_000, 30).ok).toBe(false);
        expect(useWalletStore().balance).toBe(100_000);
    });

    it('keeps rewards illustrative', () => {
        const stakingStore = useStakingStore();
        const position = useDemoStore().stakingPositions[0]!;

        expect(getIllustrativeReward(100_000, 1_000, 365)).toBe(10_000);
        expect(stakingStore.getReward(position)).toBeGreaterThanOrEqual(0);
        stakingStore.closePosition(position.id);
        expect(useWalletStore().balance).toBe(100_000 + position.amount);
    });
});

describe('governance', () => {
    it('counts a vote once and remembers it', () => {
        const governanceStore = useGovernanceStore();
        const proposal = proposals[0]!;
        const option = proposal.options[1]!;
        const total = governanceStore.getTotal(proposal.id);

        expect(governanceStore.vote(proposal.id, undefined).ok).toBe(false);
        governanceStore.setActiveVote(proposal.id, option.id);
        expect(governanceStore.vote(proposal.id, governanceStore.selected[proposal.id]).ok).toBe(true);

        expect(governanceStore.getVote(proposal.id)).toBe(option.id);
        expect(governanceStore.getTotal(proposal.id)).toBe(total + 1);
        expect(governanceStore.getOptions(proposal.id).find(item => item.id === option.id)?.votes).toBe(option.votes + 1);

        expect(governanceStore.vote(proposal.id, proposal.options[0]!.id).ok).toBe(false);
        governanceStore.setActiveVote(proposal.id, proposal.options[0]!.id);
        expect(governanceStore.getVote(proposal.id)).toBe(option.id);
        expect(governanceStore.getTotal(proposal.id)).toBe(total + 1);
    });

    it('ignores unknown options and closed proposals', () => {
        const governanceStore = useGovernanceStore();

        expect(governanceStore.vote('cats', 'unknown').ok).toBe(false);
        expect(governanceStore.vote('night-maps', 'night-no').ok).toBe(false);
        expect(governanceStore.vote('missing', 'x').ok).toBe(false);
    });
});

describe('academy', () => {
    it('enrols after every step is filled and only once', () => {
        const coursesStore = useCoursesList();
        coursesStore.setIsChoosen('tradingBasics');

        expect(coursesStore.getAllowedStep(4)).toBe(2);
        expect(coursesStore.enrol().ok).toBe(false);

        Object.assign(coursesStore.draft, { name: 'Alex', age: '25', occupation: 'Student', purpose: 'Learn' });
        expect(coursesStore.getAllowedStep(4)).toBe(4);
        expect(coursesStore.enrol().ok).toBe(true);
        expect(coursesStore.getEnrolment('tradingBasics')?.progress).toBe(0);

        Object.assign(coursesStore.draft, { name: 'Alex', age: '25', occupation: 'Student', purpose: 'Learn' });
        expect(coursesStore.enrol().ok).toBe(false);
        expect(useDemoStore().enrolments.filter(item => item.courseId === 'tradingBasics')).toHaveLength(1);
    });

    it('validates personal details', () => {
        const coursesStore = useCoursesList();

        Object.assign(coursesStore.draft, { name: 'A', age: '25', occupation: 'Student' });
        expect(coursesStore.getStepError(2)).not.toBeNull();
        Object.assign(coursesStore.draft, { name: 'Alex', age: '7', occupation: 'Student' });
        expect(coursesStore.getStepError(2)).not.toBeNull();
        Object.assign(coursesStore.draft, { name: 'Alex', age: 'old', occupation: 'Student' });
        expect(coursesStore.getStepError(2)).not.toBeNull();
    });

    it('moves the progress forward up to the end', () => {
        const coursesStore = useCoursesList();

        expect(coursesStore.completeLesson('web3Basics').ok).toBe(true);
        expect(coursesStore.getEnrolment('web3Basics')!.progress).toBeGreaterThan(25);
        expect(coursesStore.completeLesson('tradingBasics').ok).toBe(false);

        for (let i = 0; i < 10; i++) coursesStore.completeLesson('web3Basics');
        expect(coursesStore.getEnrolment('web3Basics')!.progress).toBe(100);
        expect(coursesStore.completeLesson('web3Basics').ok).toBe(false);
    });
});

describe('guilds', () => {
    it('sends one application to a guild', () => {
        const guildList = useGuildList();
        guildList.setIsChoosen('night-watch');

        expect(guildList.getAllowedJoinStep(4)).toBe(2);
        Object.assign(guildList.joinDraft, { purpose: 'Play together', assets: '100', stake: '20' });
        expect(guildList.join().ok).toBe(true);
        expect(guildList.getMembership('night-watch')?.status).toBe('pending');

        Object.assign(guildList.joinDraft, { purpose: 'Play together', assets: '100', stake: '20' });
        expect(guildList.join().ok).toBe(false);
        expect(guildList.leave('night-watch').ok).toBe(true);
        expect(guildList.getMembership('night-watch')).toBeUndefined();
    });

    it('forms a guild with a unique name', () => {
        const guildList = useGuildList();
        const draft = { name: 'Owl Riders', description: 'Night races', mission: 'Race', vision: 'Win', values: 'Fair', category: 'Gamers', assetsStaked: '10', currentSupport: 'None', assetsNeeded: '20', headcount: '12', support: [], minimalValue: '50' };

        expect(guildList.getAllowedFormStep(5)).toBe(1);
        Object.assign(guildList.formDraft, { ...draft, headcount: '1' });
        expect(guildList.getAllowedFormStep(5)).toBe(3);

        Object.assign(guildList.formDraft, draft);
        expect(guildList.form().ok).toBe(true);
        expect(guildList.getMembership('own-owl-riders')?.role).toBe('founder');

        Object.assign(guildList.formDraft, draft);
        expect(guildList.getFormError(1)).toMatch(/already exists/);
        Object.assign(guildList.formDraft, { ...draft, name: 'Pirate Guild' });
        expect(guildList.getFormError(1)).toMatch(/already exists/);
    });
});

describe('tournaments and launchpad', () => {
    it('registers for a tournament once and allows leaving', () => {
        const tournamentsStore = useTournamentsStore();

        expect(tournamentsStore.register('weekend-cup').ok).toBe(true);
        expect(tournamentsStore.register('weekend-cup').ok).toBe(false);
        expect(tournamentsStore.registered.map(item => item.id)).toContain('weekend-cup');
        expect(tournamentsStore.leave('weekend-cup').ok).toBe(true);
        expect(tournamentsStore.register('autumn-open').ok).toBe(false);
        expect(tournamentsStore.leave('autumn-open').ok).toBe(false);
    });

    it('keeps launchpad commitments within the limit', () => {
        const launchpadStore = useLaunchpadStore();

        expect(launchpadStore.invest('lp-1', 'sky-harbor', 60_000).ok).toBe(true);
        expect(launchpadStore.invest('lp-1', 'sky-harbor', 1_000).ok).toBe(false);
        expect(launchpadStore.invest('lp-2', 'sky-harbor', 50_000).ok).toBe(false);
        expect(launchpadStore.invest('lp-3', 'sky-harbor', 40_001).ok).toBe(false);
        expect(launchpadStore.invest('lp-4', 'sky-harbor', 30_000).ok).toBe(true);
        expect(launchpadStore.getFunds('sky-harbor')).toBe(90_000);
        expect(useWalletStore().balance).toBe(10_000);
    });
});
