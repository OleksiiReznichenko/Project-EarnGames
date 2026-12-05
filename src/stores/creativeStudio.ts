import { defineStore } from 'pinia';
import type { ActionResult, StudioSettings, StudioVideo } from '@/typing/demo';
import { useDemoStore } from '@/stores/demo';

type Navigation = {
    name: string,
    to: string,
    active: boolean
}

export enum StudioPeriod {
    WEEK = 'For this week',
    MONTH = 'For this month',
    YEAR = 'For this year',
}

interface State {
    navigation: Navigation[],
    analyticsNav: Navigation[],
    period: StudioPeriod,
    // NEW CONTENT BEFORE IT IS ADDED, NOT SAVED ANYWHERE
    uploadDraft: Pick<StudioVideo, 'title' | 'description' | 'type'>,
}

export const useCreativeStudioStore = defineStore('creativeStudioStore', {
  state: (): State => ({
    navigation: [
        {
            name: 'My Content',
            to: '/creativeStudio/myContent',
            active: true
        },
        {
            name: 'Analytics',
            to: '/creativeStudio/analytics',
            active: false
        },
        {
            name: 'Monetization',
            to: '/creativeStudio/monetization',
            active: false
        },
        {
            name: 'Profile Settings',
            to: '/creativeStudio/profileSettings',
            active: false
        },
    ],
    analyticsNav: [
        {
            name: 'Review',
            to: 'creativeStudioReview',
            active: true
        },
        {
            name: 'Content',
            to: 'creativeStudioContent',
            active: false
        },
        {
            name: 'Audience',
            to: 'creativeStudioAudience',
            active: false
        },
    ],
    period: StudioPeriod.WEEK,
    uploadDraft: { title: '', description: '', type: 'Video' },
  }),

  getters: {
    videos: (): StudioVideo[] => useDemoStore().studioVideos,
    // THE MOST WATCHED VIDEOS FIRST
    popularVideos: (): StudioVideo[] => {
        return useDemoStore().studioVideos.filter(item => item.access === 'Public').sort((a, b) => b.views - a.views);
    },
    settings: (): StudioSettings => useDemoStore().studioSettings,
  },

  actions: {
    // KEEP TABS IN AGREEMENT WITH THE OPENED PAGE
    setActiveRoute(name: string, path: string): void {
        this.analyticsNav.forEach(item => item.active = item.to === name);
        const isAnalytics = this.analyticsNav.some(item => item.active);
        this.navigation.forEach(item => {
            item.active = item.name === 'Analytics' ? isAnalytics : item.to.toLowerCase() === path.toLowerCase();
        });
    },
    setPeriod(period: StudioPeriod): void {
        this.period = period;
    },
    getVideoError(title: string): string | null {
        if (title.trim().length < 3) return 'Enter a name with at least three characters.';
        if (title.trim().length > 80) return 'The name is longer than 80 characters.';
        return null;
    },
    addVideo(operationId: string, data: Pick<StudioVideo, 'title' | 'description' | 'type'>): ActionResult {
        const demoStore = useDemoStore();
        const error = this.getVideoError(data.title);

        if (error) return { ok: false, message: error };
        if (demoStore.studioVideos.some(item => item.id === operationId)) {
            return { ok: false, message: 'This content has already been added.' };
        }

        this.uploadDraft = { title: '', description: '', type: 'Video' };
        demoStore.studioVideos.unshift({
            id: operationId,
            title: data.title.trim(),
            description: data.description.trim(),
            type: data.type,
            date: new Date().toISOString().slice(0, 10),
            views: 0,
            comments: 0,
            likes: 0,
            access: 'Private',
        });
        return { ok: true, message: `${data.title.trim()} is added to your content.` };
    },
    updateVideo(id: string, data: Partial<Pick<StudioVideo, 'title' | 'description' | 'access'>>): ActionResult {
        const video = this.videos.find(item => item.id === id);
        if (!video) return { ok: false, message: 'This content does not exist.' };

        const error = data.title === undefined ? null : this.getVideoError(data.title);
        if (error) return { ok: false, message: error };

        Object.assign(video, data);
        return { ok: true, message: 'Content updated.' };
    },
    removeVideo(id: string): ActionResult {
        const demoStore = useDemoStore();
        if (!this.videos.some(item => item.id === id)) return { ok: false, message: 'This content does not exist.' };

        demoStore.studioVideos = demoStore.studioVideos.filter(item => item.id !== id);
        return { ok: true, message: 'Content removed.' };
    },
    updateSettings(data: Partial<StudioSettings>): ActionResult {
        if (data.displayName !== undefined && data.displayName.trim().length < 2) {
            return { ok: false, message: 'Enter a display name with at least two characters.' };
        }
        Object.assign(useDemoStore().studioSettings, data);
        return { ok: true, message: 'Settings saved.' };
    },
    // ILLUSTRATIVE SWITCH, NO ACCOUNTS ARE CONNECTED
    toggleLinked(name: string): void {
        const { studioSettings } = useDemoStore();
        studioSettings.linked = studioSettings.linked.includes(name)
            ? studioSettings.linked.filter(item => item !== name)
            : [...studioSettings.linked, name];
    }
  }
});
