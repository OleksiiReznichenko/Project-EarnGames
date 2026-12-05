import { describe, expect, it } from 'vitest';
import { createMemoryHistory, createRouter, type RouteLocationNormalized } from 'vue-router';
import { routes, scrollBehavior } from '@/router/routes';

const createTestRouter = () => createRouter({ history: createMemoryHistory(), routes });

const resolve = (path: string) => createTestRouter().resolve(path);

describe('routes', () => {
    it.each([
        ['/', 'home'],
        ['/gameList', 'gameList'],
        ['/gameAbout/owlrise', 'gameAbout'],
        ['/gameReview/owlrise', 'gameReview'],
        ['/NFTMarket', 'NFTMarket'],
        ['/NFTItem/crystal-owl', 'NFTItem'],
        ['/streamList', 'streamList'],
        ['/streamPage/design-webinar', 'streamPage'],
        ['/creativeStudio/myContent', 'myContent'],
        ['/creativeStudio/review', 'creativeStudioReview'],
        ['/profile/wallet', 'wallet'],
        ['/profile/fixStaking', 'fixStaking'],
        ['/profile/settings/security', 'securitySettings'],
        ['/tournaments/game/weekend-cup', 'tournamentGame'],
        ['/JoinGuild/2', 'SecondJoin'],
        ['/FormGuild/5', 'FifthForm'],
        ['/Launchpad/ProjectPage/sky-harbor', 'ProjectPage'],
        ['/leaderboard/achievements', 'leaderboardAchievements'],
        ['/academy', 'academy'],
        ['/courses/creativeTraining', 'creativeTraining'],
        ['/courses/gamedevTraining', 'gamedevTraining'],
        ['/courses/gameplayTraining', 'gameplayTraining'],
        ['/courses/tradingBasics', 'tradingBasics'],
        ['/courses/web3Basics', 'web3Basics'],
        ['/courses/web3Developer', 'web3Developer'],
        ['/joinCourse/stepThree', 'joinCourseThird'],
        ['/staking/defi', 'defi-staking'],
        ['/governance', 'governance'],
        ['/vote/cats', 'vote'],
        ['/mysteryBox', 'mysteryBox'],
        ['/ambassadors', 'ambassadors'],
        ['/becomeAmbassador', 'becomeAmbassador'],
        ['/connectWallet', 'connectWallet'],
        ['/deposit', 'deposit'],
        ['/upload', 'upload'],
    ])('%s opens %s', (path, name) => {
        expect(resolve(path).name).toBe(name);
    });

    it('sends unknown addresses to the not found page', () => {
        expect(resolve('/does/not/exist').name).toBe('notFound');
    });

    it('has unique route names', () => {
        const names: string[] = [];
        const collect = (list: typeof routes) => list.forEach(item => {
            if (item.name) names.push(String(item.name));
            if (item.children) collect(item.children);
        });
        collect(routes);

        expect(new Set(names).size).toBe(names.length);
    });

    it.each([
        ['/profile/fixStaiking', '/profile/fixStaking'],
        ['/profile/defiStaiking', '/profile/defiStaking'],
        ['/gamePage', '/gameAbout'],
        ['/gamePage/neon-rider', '/gameAbout/neon-rider'],
        ['/profile', '/profile/blogAndNews'],
        ['/staking', '/staking/fix'],
        ['/leaderboard', '/leaderboard/profile'],
        ['/creativeStudio', '/creativeStudio/myContent'],
        ['/JoinGuild', '/JoinGuild/1'],
        ['/joinCourse', '/joinCourse/stepOne'],
        ['/tournaments/game', '/tournaments'],
        ['/courses', '/academy'],
    ])('redirects %s to %s', async (from, to) => {
        const router = createTestRouter();
        await router.push(from);

        expect(router.currentRoute.value.path).toBe(to);
    });
});

describe('scroll behaviour', () => {
    const location = (path: string, matchedPath: string, params = {}, hash = '') => ({
        path,
        hash,
        params,
        matched: [{ path: matchedPath }],
    }) as unknown as RouteLocationNormalized;

    it('keeps the scroll position inside one page with tabs', () => {
        const result = scrollBehavior(location('/profile/wallet', '/profile'), location('/profile/blogAndNews', '/profile'), null);
        expect(result).toBe(false);
    });

    it('returns to the saved position on back and forward', async () => {
        const result = await scrollBehavior(location('/gameList', '/gameList'), location('/NFTMarket', '/NFTMarket'), { left: 0, top: 640 });
        expect(result).toEqual({ left: 0, top: 640 });
    });

    it('starts a new page from the top', async () => {
        const result = await scrollBehavior(location('/gameList', '/gameList'), location('/NFTMarket', '/NFTMarket'), null);
        expect(result).toEqual({ left: 0, top: 0 });
    });

    it('scrolls to a section of the same page', () => {
        const result = scrollBehavior(location('/deposit', '/deposit', {}, '#demo-deposit'), location('/deposit', '/deposit'), null);
        expect(result).toMatchObject({ el: '#demo-deposit' });
    });
});
