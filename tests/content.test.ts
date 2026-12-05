import { describe, expect, it } from 'vitest';
import { videoFixtures } from '@/data/videos';
import { useYoutubeStore } from '@/stores/youtube';
import { useCommentsStore } from '@/stores/comments';
import { useCreativeStudioStore } from '@/stores/creativeStudio';
import { useGameStore } from '@/stores/game';
import { useUserStore } from '@/stores/user';
import { useProfileStore } from '@/stores/profile';
import { useDemoStore } from '@/stores/demo';
import { GameCategories, GameCategory, GameGenre, GameSortBY } from '@/typing/game';
import { tickets } from '@/data/mysteryBox';

describe('video metadata', () => {
    it('keeps the metadata of every video separate', () => {
        const youtubeStore = useYoutubeStore();
        const [firstId, secondId] = Object.keys(videoFixtures) as [string, string];

        const first = youtubeStore.getVideoInfo(firstId)!;
        const second = youtubeStore.getVideoInfo(secondId)!;

        expect(first.title).toBe(videoFixtures[firstId]!.title);
        expect(second.title).toBe(videoFixtures[secondId]!.title);
        expect(first).not.toBe(second);

        first.title = 'Changed';
        expect(youtubeStore.getVideoInfo(secondId)!.title).toBe(videoFixtures[secondId]!.title);
        expect(videoFixtures[firstId]!.title).not.toBe('Changed');
        expect(youtubeStore.getVideoInfo('missing')).toBeNull();
        expect(youtubeStore.getVideoInfo('constructor')).toBeNull();
    });

    it('never claims that a recording is live', () => {
        expect(Object.values(videoFixtures).every(item => item.platform === 'Recording')).toBe(true);
    });
});

describe('comments and posts', () => {
    it('adds comments to one card only', () => {
        const commentsStore = useCommentsStore();
        const before = commentsStore.getAmount('post:b');

        expect(commentsStore.addComment('post:a', '   ').ok).toBe(false);
        expect(commentsStore.addComment('post:a', 'Nice race!').ok).toBe(true);

        expect(commentsStore.getAmount('post:a')).toBe(before + 1);
        expect(commentsStore.getAmount('post:b')).toBe(before);
    });

    it('removes only own comments', () => {
        const commentsStore = useCommentsStore();
        commentsStore.addComment('post:a', 'Mine');
        const own = commentsStore.getThreads('post:a').flatMap(item => item.comments).find(item => item.own)!;
        const other = commentsStore.getThreads('post:a').flatMap(item => item.comments).find(item => !item.own)!;

        commentsStore.removeComment('post:a', other.id);
        commentsStore.removeComment('post:a', own.id);
        const ids = commentsStore.getThreads('post:a').flatMap(item => item.comments).map(item => item.id);

        expect(ids).toContain(other.id);
        expect(ids).not.toContain(own.id);
    });

    it('creates, edits and removes profile posts', () => {
        const profileStore = useProfileStore();
        const amount = profileStore.posts.length;

        expect(profileStore.addPost('').ok).toBe(false);
        expect(profileStore.addPost('First race of the season').ok).toBe(true);
        const id = profileStore.posts[0]!.id;
        expect(profileStore.updatePost(id, 'Second race').ok).toBe(true);
        expect(profileStore.posts[0]!.text).toBe('Second race');
        expect(profileStore.removePost(id).ok).toBe(true);
        expect(profileStore.posts).toHaveLength(amount);
    });
});

describe('creative studio', () => {
    it('adds a private draft once, edits and removes it', () => {
        const studioStore = useCreativeStudioStore();
        const amount = studioStore.videos.length;

        expect(studioStore.addVideo('v-1', { title: 'ab', description: '', type: 'Video' }).ok).toBe(false);
        expect(studioStore.addVideo('v-1', { title: 'Night route', description: 'Draft', type: 'Video' }).ok).toBe(true);
        expect(studioStore.addVideo('v-1', { title: 'Night route', description: 'Draft', type: 'Video' }).ok).toBe(false);
        expect(studioStore.videos[0]).toMatchObject({ id: 'v-1', access: 'Private' });

        studioStore.updateVideo('v-1', { access: 'Public', title: 'Night route, final' });
        expect(studioStore.popularVideos.map(item => item.id)).toContain('v-1');

        expect(studioStore.removeVideo('v-1').ok).toBe(true);
        expect(studioStore.videos).toHaveLength(amount);
    });
});

describe('games and profile', () => {
    it('filters, searches and sorts the game list', () => {
        const gameStore = useGameStore();

        gameStore.pickCategories(GameCategories.GENRE, GameGenre.ACTION);
        expect(gameStore.games.every(item => item.genre === GameGenre.ACTION)).toBe(true);

        gameStore.pickCategories(GameCategories.CATEGORY, GameCategory.NEW);
        expect(gameStore.games.every(item => item.categories.includes(GameCategory.NEW))).toBe(true);

        gameStore.resetCategories();
        gameStore.setSearch('owl');
        expect(gameStore.games.map(item => item.id)).toEqual(['owlrise']);

        gameStore.setSearch('');
        gameStore.setSortType(GameSortBY.NAME);
        const titles = gameStore.games.map(item => item.title);
        expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
    });

    it('validates profile changes and uses bundled avatars only', () => {
        const userStore = useUserStore();

        expect(userStore.updateProfile('email', 'not-an-email').ok).toBe(false);
        expect(userStore.updateProfile('username', 'Night Owl').ok).toBe(true);
        expect(userStore.user.username).toBe('Night Owl');

        userStore.changeAvatar();
        expect(useDemoStore().profile.avatar).toMatch(/^\/img\/user\//);
    });
});

describe('mystery box tickets', () => {
    it('shows a badge tier that follows the rarity of the ticket', () => {
        const order = ['Common', 'Rare', 'Legendary'];
        const list = Object.values(tickets).sort((a, b) => order.indexOf(a.rarity) - order.indexOf(b.rarity));

        expect(list.map(item => item.tier)).toEqual(['R', 'SR', 'SSR']);
        // RARER TICKETS HAVE A SMALLER FICTIONAL SUPPLY
        expect(list.map(item => item.count)).toEqual([...list.map(item => item.count)].sort((a, b) => b - a));
    });
});

describe('favorites', () => {
    it('counts, keeps and resets a favorite', () => {
        const demoStore = useDemoStore();
        const key = 'favorite:crystal-owl';

        expect(demoStore.isLiked(key)).toBe(false);
        demoStore.toggleLike(key);
        expect(demoStore.isLiked(key)).toBe(true);
        expect(demoStore.likes.filter(item => item === key)).toHaveLength(1);

        demoStore.toggleLike(key);
        expect(demoStore.isLiked(key)).toBe(false);

        demoStore.toggleLike(key);
        demoStore.resetDemo();
        expect(useDemoStore().isLiked(key)).toBe(false);
    });
});
