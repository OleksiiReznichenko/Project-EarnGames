import { StudioPeriod } from '@/stores/creativeStudio';

export type StudioOption = {
    id: number,
    title: string,
    value: string,
    stats: string,
    // TOOLTIP UNDER THE VALUE
    label: string,
    data: number[],
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// FIXED LABELS, THE ANALYTICS ARE FICTIONAL
export const getStudioLabels = (period: StudioPeriod): string[] => {
    if (period === StudioPeriod.WEEK) return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    if (period === StudioPeriod.MONTH) return ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    return MONTHS;
};

// THE SAME NUMBERS FOR THE SAME SEED, A SMOOTH WAVE WITH A LIGHT TREND
const createSeries = (seed: number, length: number, base: number, spread: number): number[] => {
    return Array.from({ length }, (_, index) => {
        const wave = Math.sin((index + seed) * 1.7) * .5 + Math.cos((index * seed) % 7) * .3;
        return Math.max(0, Math.round(base + spread * wave + index * spread * .08));
    });
};

const sum = (data: number[]): number => data.reduce((total, item) => total + item, 0);
const format = (value: number): string => value.toLocaleString('en-US').replace(/,/g, ' ');

const scales: Record<StudioPeriod, number> = {
    [StudioPeriod.WEEK]: 1,
    [StudioPeriod.MONTH]: 6,
    [StudioPeriod.YEAR]: 25,
};

export const getReviewOptions = (period: StudioPeriod): StudioOption[] => {
    const length = getStudioLabels(period).length;
    const scale = scales[period];
    const views = createSeries(3, length, 1500 * scale, 700 * scale);
    const time = createSeries(5, length, 9, 3);
    const subscribers = createSeries(7, length, 20 * scale, 12 * scale);

    return [
        { id: 0, title: 'Views', value: format(sum(views)), stats: 'Fictional data for this demo', label: 'Views', data: views },
        { id: 1, title: 'Viewing time', value: `${Math.round(sum(time) / length)} min`, stats: 'Average for one view', label: 'Minutes', data: time },
        { id: 2, title: 'Subscribers', value: `+${format(sum(subscribers))}`, stats: '', label: 'New subscribers', data: subscribers },
    ];
};

export const getAudienceOptions = (period: StudioPeriod): StudioOption[] => {
    const length = getStudioLabels(period).length;
    const scale = scales[period];
    const viewers = createSeries(11, length, 900 * scale, 400 * scale);
    const average = createSeries(13, length, 3, 1);
    const subscribers = createSeries(7, length, 20 * scale, 12 * scale);

    return [
        { id: 0, title: 'Unique viewers', value: format(sum(viewers)), stats: '', label: 'Unique viewers', data: viewers },
        { id: 1, title: 'Average number of views per user', value: (sum(average) / length).toFixed(1), stats: '', label: 'Views per user', data: average },
        { id: 2, title: 'Subscribers', value: `+${format(sum(subscribers))}`, stats: '', label: 'New subscribers', data: subscribers },
    ];
};

// ILLUSTRATIVE INCOME, NO MONETIZATION EXISTS IN THE DEMO
export const getIncomeOptions = (period: StudioPeriod): StudioOption[] => {
    const length = getStudioLabels(period).length;
    const income = createSeries(17, length, 120 * scales[period], 60 * scales[period]);
    return [{ id: 0, title: 'Illustrative income', value: `$ ${format(sum(income))}`, stats: '', label: 'Illustrative income, $', data: income }];
};
