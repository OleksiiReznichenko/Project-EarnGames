import { defineStore } from 'pinia'
import type { ActionResult, GuildMembership } from '@/typing/demo';
import { guilds, type Guild } from '@/data/guilds';
import { parseMoney } from '@/services/demo/money';
import { useDemoStore } from '@/stores/demo';

interface guildInfo extends Guild {
    isChoosen: boolean,
}

interface State {
    choosenId: string,
    // ANSWERS OF THE FORMS, THEY ARE NOT SAVED ANYWHERE
    joinDraft: {
        purpose: string,
        assets: string,
        stake: string,
    },
    formDraft: {
        name: string,
        description: string,
        mission: string,
        vision: string,
        values: string,
        category: string,
        assetsStaked: string,
        currentSupport: string,
        assetsNeeded: string,
        headcount: string,
        support: string[],
        minimalValue: string,
    },
}

const createJoinDraft = (): State['joinDraft'] => ({ purpose: '', assets: '', stake: '' });

const createFormDraft = (): State['formDraft'] => ({
    name: '',
    description: '',
    mission: '',
    vision: '',
    values: '',
    category: 'Gamers',
    assetsStaked: '',
    currentSupport: '',
    assetsNeeded: '',
    headcount: '',
    support: [],
    minimalValue: '',
});

const isShort = (value: string, length: number = 3): boolean => value.trim().length < length;
const isNumber = (value: string): boolean => /^\d{1,7}([.,]\d{1,2})?$/.test(value.trim());

export const useGuildList = defineStore('guildList', {
    state: (): State => ({
        choosenId: 'gamers-guild',
        joinDraft: createJoinDraft(),
        formDraft: createFormDraft(),
    }),
    getters: {
        choosenGuild: (state): Guild | undefined => guilds.find(item => item.id === state.choosenId),
        memberships: (): GuildMembership[] => useDemoStore().guilds,
    },
    actions: {
        setIsChoosen(id: string): void {
            if (guilds.some(item => item.id === id)) this.choosenId = id;
        },

        getGuildListByName(guildName: string): guildInfo[] {
            return guilds
                .filter(item => item.guildName.toLowerCase().includes(guildName.trim().toLowerCase()))
                .map(item => ({ ...item, isChoosen: item.id === this.choosenId }));
        },

        getMembership(id: string): GuildMembership | undefined {
            return useDemoStore().guilds.find(item => item.id === id);
        },

        isNameTaken(name: string): boolean {
            const names = [...guilds.map(item => item.guildName), ...useDemoStore().guilds.map(item => item.name)];
            return names.some(item => item.toLowerCase() === name.trim().toLowerCase());
        },

        // NULL IF THE STEP IS FILLED CORRECTLY
        getJoinError(step: number): string | null {
            const { purpose, assets, stake } = this.joinDraft;

            if (step === 1) {
                if (!this.choosenGuild) return 'Choose a guild.';
                if (this.getMembership(this.choosenId)) return 'You have already applied to this guild.';
            }
            if (step === 2 && isShort(purpose)) return 'Describe your purpose.';
            if (step === 3 && (!isNumber(assets) || !isNumber(stake))) return 'Enter both values as numbers.';
            return null;
        },

        getFormError(step: number): string | null {
            const draft = this.formDraft;

            if (step === 1) {
                if (isShort(draft.name)) return 'Enter a guild name with at least three characters.';
                if (this.isNameTaken(draft.name)) return 'A guild with this name already exists.';
                if (isShort(draft.description)) return 'Describe the guild.';
                if (isShort(draft.mission) || isShort(draft.vision) || isShort(draft.values)) return 'Fill in the mission, vision and values.';
            }
            if (step === 2 && !draft.category) return 'Select a category.';
            if (step === 3) {
                if (!isNumber(draft.assetsStaked) || !isNumber(draft.assetsNeeded)) return 'Enter the assets as numbers.';
                if (isShort(draft.currentSupport, 1)) return 'Describe the current support.';
                if (!/^\d{1,3}$/.test(draft.headcount.trim()) || Number(draft.headcount) < 2) return 'Max headcount has to be a number from 2 to 999.';
            }
            if (step === 5 && parseMoney(draft.minimalValue) === null) return 'Enter a valid minimal value.';
            return null;
        },

        // THE FIRST STEP THAT STILL HAS TO BE COMPLETED BEFORE THE GIVEN ONE
        getAllowedJoinStep(step: number): number {
            for (let i = 1; i < step; i++) {
                if (this.getJoinError(i)) return i;
            }
            return step;
        },

        getAllowedFormStep(step: number): number {
            for (let i = 1; i < step; i++) {
                if (this.getFormError(i)) return i;
            }
            return step;
        },

        toggleSupport(name: string): void {
            const { support } = this.formDraft;
            this.formDraft.support = support.includes(name) ? support.filter(item => item !== name) : [...support, name];
        },

        join(): ActionResult {
            for (let i = 1; i <= 3; i++) {
                const error = this.getJoinError(i);
                if (error) return { ok: false, message: error };
            }

            const guild = this.choosenGuild as Guild;
            useDemoStore().guilds.push({ id: guild.id, name: guild.guildName, role: 'member', status: 'pending', date: Date.now() });
            this.joinDraft = createJoinDraft();
            return { ok: true, message: `Your application to ${guild.guildName} is sent.` };
        },

        form(): ActionResult {
            for (let i = 1; i <= 5; i++) {
                const error = this.getFormError(i);
                if (error) return { ok: false, message: error };
            }

            const name = this.formDraft.name.trim();
            const id = `own-${name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-')}`;
            if (this.getMembership(id)) return { ok: false, message: 'A guild with this name already exists.' };

            useDemoStore().guilds.push({ id, name, role: 'founder', status: 'member', date: Date.now() });
            this.formDraft = createFormDraft();
            return { ok: true, message: `${name} is created.` };
        },

        leave(id: string): ActionResult {
            const demoStore = useDemoStore();
            if (!this.getMembership(id)) return { ok: false, message: 'You are not a member of this guild.' };

            demoStore.guilds = demoStore.guilds.filter(item => item.id !== id);
            return { ok: true, message: 'You have left the guild.' };
        }
    },
});
