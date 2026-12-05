import { defineStore } from 'pinia';
import type { ActionResult, LaunchpadApplication } from '@/typing/demo';
import { getProjectById, projects, type Project } from '@/data/projects';
import { formatMoney, isValidAmount } from '@/services/demo/money';
import { useDemoStore } from '@/stores/demo';
import { useWalletStore } from '@/stores/wallet';

export enum ProjectSortBY {
    RECENTLYCREATED = 'Recently created',
    ENDINGSOON = 'Ending soon',
    MOSTPARTICIPANTS = 'Most participants',
    HIGHESTRATE = 'Highest rate',
    OLDEST = 'Oldest',
}

interface State {
    sortType: ProjectSortBY,
}

export const useLaunchpadStore = defineStore('launchpadStore', {
    state: (): State => ({
        sortType: ProjectSortBY.RECENTLYCREATED,
    }),

    getters: {
        list: (state): Project[] => {
            const compare: Record<ProjectSortBY, (a: Project, b: Project) => number> = {
                [ProjectSortBY.RECENTLYCREATED]: (a, b) => b.created.localeCompare(a.created),
                [ProjectSortBY.OLDEST]: (a, b) => a.created.localeCompare(b.created),
                [ProjectSortBY.ENDINGSOON]: (a, b) => a.endTime.localeCompare(b.endTime),
                [ProjectSortBY.MOSTPARTICIPANTS]: (a, b) => b.participants - a.participants,
                [ProjectSortBY.HIGHESTRATE]: (a, b) => b.apy - a.apy,
            };
            return [...projects].sort(compare[state.sortType]);
        },
        applications: (): { project: Project, data: LaunchpadApplication }[] => {
            return useDemoStore().launchpadApplications.flatMap(data => {
                const project = getProjectById(data.projectId);
                return project ? [{ project, data }] : [];
            });
        },
    },

    actions: {
        setSortType(type: ProjectSortBY): void {
            this.sortType = type;
        },
        // CENTS
        getFunds(projectId: string): number {
            return useDemoStore().launchpadApplications.find(item => item.projectId === projectId)?.amount ?? 0;
        },
        getRemainingLimit(project: Project): number {
            return Math.max(0, project.limit - this.getFunds(project.id));
        },
        invest(operationId: string, projectId: string, amount: number | null): ActionResult {
            const demoStore = useDemoStore();
            const project = getProjectById(projectId);

            if (!project) return { ok: false, message: 'This project does not exist.' };
            if (!isValidAmount(amount)) return { ok: false, message: 'Enter a valid amount.' };
            if (amount > this.getRemainingLimit(project)) return { ok: false, message: 'The amount is above your limit for this project.' };

            const result = useWalletStore().applyTransaction({
                id: operationId,
                type: 'launchpad',
                title: project.name,
                amount: -amount,
                fee: 0,
            });
            if (!result.ok) return result;

            const application = demoStore.launchpadApplications.find(item => item.projectId === projectId);
            if (application) {
                application.amount += amount;
            } else {
                demoStore.launchpadApplications.push({ projectId, amount, date: Date.now() });
            }
            return { ok: true, message: `$ ${formatMoney(amount)} committed to ${project.name}. Demo funds only.` };
        }
    }
});
