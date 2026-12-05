import { defineStore } from 'pinia'
import type { ToastInfo } from '@/interfaces/notification';
import type { ActionResult } from '@/typing/demo';

interface State {
  learnEarnDropdownOpenedIndicator: boolean;
  notificationsDropdownOpenedIndicator: boolean;
  profileDropdownOpenedIndicator: boolean;
  toasts: ToastInfo[];
}

const TOAST_DURATION = 4500;
let toastCounter = 0;

export const useBaseStore = defineStore('baseStore', {
  state: (): State => ({
    learnEarnDropdownOpenedIndicator: false,
    notificationsDropdownOpenedIndicator: false,
    profileDropdownOpenedIndicator: false,
    toasts: [],
  }),

  actions: {
    // CHECK IF DEVICE IS TOUCH TYPE OR MOUSE TYPE
    isTouchDevice(): boolean {
      return (('ontouchstart' in window) ||  
        (navigator.maxTouchPoints > 0));
    },
    // CHECK IF THE USER PREFERS LESS MOTION
    isReducedMotion(): boolean {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },
    toggleLearnEarnDropdown(): void {
      this.$state.learnEarnDropdownOpenedIndicator = !this.$state.learnEarnDropdownOpenedIndicator;
    },
    closeLearnEarnDropdown(): void {
      this.$state.learnEarnDropdownOpenedIndicator = false;
    },
    toggleNotificationsDropdown(): void {
      this.$state.notificationsDropdownOpenedIndicator = !this.$state.notificationsDropdownOpenedIndicator;
    },
    closeNotificationsDropdown(): void {
      this.$state.notificationsDropdownOpenedIndicator = false;
    },
    toggleProfileDropdown(): void {
      this.$state.profileDropdownOpenedIndicator = !this.$state.profileDropdownOpenedIndicator;
    },
    closeProfileDropdown(): void {
      this.$state.profileDropdownOpenedIndicator = false;
    },
    closeAllDropdowns(): void {
      this.closeLearnEarnDropdown();
      this.closeNotificationsDropdown();
      this.closeProfileDropdown();
    },
    // SHORT MESSAGES
    notify(title: string, description: string, isError: boolean = false): void {
      const id = ++toastCounter;
      this.toasts = [...this.toasts, { id, title, description, isError }].slice(-3);
      setTimeout(() => this.closeToast(id), TOAST_DURATION);
    },
    notifyResult(title: string, result: ActionResult): boolean {
      this.notify(title, result.message, !result.ok);
      return result.ok;
    },
    notifyUnavailable(feature: string): void {
      this.notify('Demo', `${feature} is not available in the demo.`);
    },
    closeToast(id: number): void {
      this.toasts = this.toasts.filter(item => item.id !== id);
    },
  }
});
