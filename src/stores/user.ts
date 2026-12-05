import { defineStore } from 'pinia';
import type NotificationInfo from '@/interfaces/notification';
import type User from '@/interfaces/user';
import type { ActionResult, DemoProfile, DemoSettings } from '@/typing/demo';
import { useDemoStore } from '@/stores/demo';
import { useWalletStore } from '@/stores/wallet';
import { EMAIL_ERROR, PHONE_ERROR, isFictionalEmail, isFictionalPhone } from '@/services/demo/contact';

interface State {
  notifications: NotificationInfo[];
}

// PICTURES THAT CAN BE USED AS AN AVATAR
export const avatars: string[] = ['/img/user/avatar.png', '/img/user/avatar2.png'];

export const useUserStore = defineStore('userStore', {
  state: (): State => ({
    notifications: [
        {
            icon: '/svg/staking.svg',
            title: 'Staking',
            description: 'Your demo position is active',
            importantDescription: 'Woo, 90 days'
        },
        {
            icon: '/svg/staking.svg',
            title: 'Deposit',
            description: 'New demo refill for',
            importantDescription: '$ 200.00'
        },
        {
            icon: '/svg/staking.svg',
            title: 'Governance',
            description: 'A new vote has started',
            importantDescription: 'Cats in EarnGames'
        },
    ],
  }),

  getters: {
    // PROFILE AND BALANCE COME FROM THE SHARED DEMO STATE
    user: (): User => {
        const { profile } = useDemoStore();
        return {
            id: 'karnaval',
            username: profile.username,
            status: profile.status,
            bio: profile.bio,
            email: profile.email,
            phone: profile.phone,
            balance: useWalletStore().balance,
            balanceText: useWalletStore().balanceText,
            avatar: profile.avatar,
            profileBanner: profile.banner,
        };
    },
    settings: (): DemoSettings => useDemoStore().settings,
  },

  actions: {
    // NULL IF THE VALUE CAN BE SAVED
    getProfileError(field: 'username' | 'email' | 'phone' | 'bio', value: string): string | null {
        const text = value.trim();
        if (field === 'username' && !/^[\p{L}\p{N}._ -]{2,24}$/u.test(text)) return 'Use 2 to 24 letters, numbers, dots or spaces.';
        if (field === 'email' && !isFictionalEmail(text)) return EMAIL_ERROR;
        if (field === 'phone' && !isFictionalPhone(text)) return PHONE_ERROR;
        if (field === 'bio' && text.length > 180) return 'The description is longer than 180 characters.';
        return null;
    },
    updateProfile(field: 'username' | 'email' | 'phone' | 'bio', value: string): ActionResult {
        const error = this.getProfileError(field, value);
        if (error) return { ok: false, message: error };

        const profile: DemoProfile = useDemoStore().profile;
        profile[field] = value.trim();
        return { ok: true, message: 'Profile updated.' };
    },
    // SWITCH TO THE NEXT BUNDLED PICTURE
    changeAvatar(): void {
        const profile = useDemoStore().profile;
        const index = avatars.indexOf(profile.avatar);
        profile.avatar = avatars[(index + 1) % avatars.length] ?? profile.avatar;
    },
    updateSettings(settings: Partial<DemoSettings>): void {
        Object.assign(useDemoStore().settings, settings);
    }
  }
});
