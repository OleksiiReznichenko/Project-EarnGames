import { defineStore } from 'pinia'

interface State {
    activeBroadcastid: number,
    broadcastNames: string[],
}

export const useBlogNewsStore = defineStore('blognewsStore', {

  state: (): State => ({
    activeBroadcastid: 0,
    broadcastNames: ['WEB 3.0', 'UI/UX design', 'Develop']
  }),

  actions: {
    setActiveBroadCastid(id: number): void {
        this.$state.activeBroadcastid = id;
    }
  }
});
