import { defineStore } from 'pinia';
import { videoFixtures } from '@/data/videos';
import type { YoutubeVideoInfo } from '@/services/youtube/index';

interface State {
    // METADATA OF EVERY VIDEO IS STORED BY ITS ID
    videos: Record<string, YoutubeVideoInfo>,
}

export const useYoutubeStore = defineStore('youtubeStore', {
  state: (): State => ({
    videos: Object.fromEntries(Object.entries(videoFixtures).map(([id, info]) => [id, { ...info }])),
  }),

  getters: {
    // IDS OF ALL AVAILABLE VIDEOS
    ids: (state): string[] => Object.keys(state.videos),
  },

  actions: {
    getVideoInfo(id: string): YoutubeVideoInfo | null {
        return Object.prototype.hasOwnProperty.call(this.videos, id) ? this.videos[id] ?? null : null;
    },
    getIdsByTopic(topic: string): string[] {
        return this.ids.filter(id => this.videos[id]?.topic === topic);
    }
  }
});
