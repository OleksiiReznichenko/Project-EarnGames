import { defineStore } from 'pinia';
import type { ActionResult, BlogPost } from '@/typing/demo';
import { useDemoStore } from '@/stores/demo';

const MAX_POST_LENGTH = 1000;

const checkPost = (text: string): ActionResult => {
    if (!text.trim()) return { ok: false, message: 'Write something first.' };
    if (text.trim().length > MAX_POST_LENGTH) return { ok: false, message: `The post is longer than ${MAX_POST_LENGTH} characters.` };
    return { ok: true, message: 'Done.' };
};

type NavigationT = {
    name: string,
    active: boolean,
    to: string,
}
type WalletNavigationT = {
    name: string,
    active: boolean,
    to: string
}

interface State {
 navigation: NavigationT[],
 walletNavigation: WalletNavigationT[]
}

export const useProfileStore = defineStore('profileStore', {

  state: (): State => ({
    navigation: [
        {
            name: 'Blog & News',
            active: true,
            to: 'blogAndNews'
        },
        {
            name: 'Wallet',
            active: false,
            to: 'wallet'
        },
        {
            name: 'Tournaments',
            active: false,
            to: 'p-tournaments'
        },
    ],
    walletNavigation: [
        {
            name: 'Fix Staking',
            active: true,
            to: 'fixStaking'
        },
        {
            name: 'DeFi Staking',
            active: false,
            to: 'defiStaking'
        },
        {
            name: 'Launchpad',
            active: false,
            to: 'p-launchpad'
        },
    ]
  }),
  getters: {
    posts: (): BlogPost[] => useDemoStore().posts,
  },
  actions: {
    addPost(text: string): ActionResult {
        const result = checkPost(text);
        if (!result.ok) return result;

        useDemoStore().posts.unshift({
            id: `post-${Date.now().toString(36)}`,
            text: text.trim(),
            date: new Date().toISOString().slice(0, 10),
            likes: 0,
        });
        return { ok: true, message: 'Post published.' };
    },
    updatePost(id: string, text: string): ActionResult {
        const result = checkPost(text);
        if (!result.ok) return result;

        const post = useDemoStore().posts.find(item => item.id === id);
        if (!post) return { ok: false, message: 'This post does not exist.' };
        post.text = text.trim();
        return { ok: true, message: 'Post updated.' };
    },
    removePost(id: string): ActionResult {
        const demoStore = useDemoStore();
        if (!demoStore.posts.some(item => item.id === id)) return { ok: false, message: 'This post does not exist.' };
        demoStore.posts = demoStore.posts.filter(item => item.id !== id);
        delete demoStore.commentThreads[`post:${id}`];
        return { ok: true, message: 'Post deleted.' };
    },
    toggleTab(to: string): void {
        this.$state.navigation.map((item: NavigationT) => {
            if(item.to === to) {
                item.active = true;
            }
            else {
                item.active = false;
            }
        })
    },
    toggleWalletTab(to: string): void {
        this.$state.walletNavigation.map((item: WalletNavigationT) => {
            if(item.to === to) {
                item.active = true;
            }
            else {
                item.active = false;
            }
        })
    },
    getActiveTab(): string {
        return this.$state.walletNavigation.find(item => item.active)?.name ?? '';
    }
  }
});
