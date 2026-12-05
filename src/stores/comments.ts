import { defineStore } from 'pinia'
import type { ActionResult, CommentThread, DemoComment } from '@/typing/demo';
import { createDefaultMessages, createDefaultThreads } from '@/data/initialState';
import { useDemoStore } from '@/stores/demo';

export type Comment = DemoComment;

const MAX_LENGTH = 500;

const createOwnComment = (text: string, replied: string | null): DemoComment => {
    const { profile } = useDemoStore();
    return {
        id: `own-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        name: profile.username,
        replied,
        comment: text.trim(),
        time: 'Just now',
        img: profile.avatar,
        own: true,
    };
};

const checkText = (text: string): ActionResult => {
    if (!text.trim()) return { ok: false, message: 'Write something first.' };
    if (text.trim().length > MAX_LENGTH) return { ok: false, message: `The text is longer than ${MAX_LENGTH} characters.` };
    return { ok: true, message: 'Done.' };
};

export const useCommentsStore = defineStore('commentsStore', {
  actions: {
    // COMMENTS OF ONE CARD
    getThreads(cardId: string): CommentThread[] {
        return useDemoStore().commentThreads[cardId] ?? createDefaultThreads();
    },
    getAmount(cardId: string): number {
        return this.getThreads(cardId).reduce((sum, item) => sum + item.comments.length, 0);
    },
    addComment(cardId: string, text: string, threadId: string | null = null, replied: string | null = null): ActionResult {
        const result = checkText(text);
        if (!result.ok) return result;

        const demoStore = useDemoStore();
        const threads = [...this.getThreads(cardId)];
        const comment = createOwnComment(text, replied);
        const thread = threads.find(item => item.id === threadId);

        if (thread) {
            thread.comments = [...thread.comments, comment];
        } else {
            threads.push({ id: `thread-${comment.id}`, comments: [comment] });
        }

        demoStore.commentThreads[cardId] = threads;
        return { ok: true, message: 'Comment added.' };
    },
    removeComment(cardId: string, commentId: string): ActionResult {
        const threads = this.getThreads(cardId)
            .map(item => ({ ...item, comments: item.comments.filter(comment => comment.id !== commentId || !comment.own) }))
            .filter(item => item.comments.length);

        useDemoStore().commentThreads[cardId] = threads;
        return { ok: true, message: 'Comment removed.' };
    },
    removeThreads(cardId: string): void {
        delete useDemoStore().commentThreads[cardId];
    },
    // CHAT OF A RECORDING
    getMessages(videoId: string): DemoComment[] {
        return useDemoStore().chatMessages[videoId] ?? createDefaultMessages();
    },
    addMessage(videoId: string, text: string): ActionResult {
        const result = checkText(text);
        if (!result.ok) return result;

        useDemoStore().chatMessages[videoId] = [...this.getMessages(videoId), createOwnComment(text, null)].slice(-200);
        return { ok: true, message: 'Message added.' };
    }
  }
});
