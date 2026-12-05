import type { StakingPlan } from '@/typing/demo';
import wooLogo from '@/assets/svg/Staking/logo.svg';
import axsLogo from '@/assets/svg/Staking/axs.svg';
// THE OTHER TOKENS ARE FICTIONAL OR SHOWN WITHOUT A BRAND MARK, WITH SIMPLE ICONS MADE FOR THE DEMO
import thetaLogo from '@/assets/svg/Staking/theta.svg';
import novaLogo from '@/assets/svg/Staking/nova.svg';
import lumenLogo from '@/assets/svg/Staking/lumen.svg';
import egtLogo from '@/assets/svg/Staking/egt.svg';

export type StakingToken = {
    id: string,
    name: string,
    logo: string,
    // ILLUSTRATIVE RATE, HUNDREDTHS OF A PERCENT
    apr: Record<StakingPlan, number>,
    // CENTS
    min: number,
    terms: number[],
}

// FICTIONAL PERSONAL QUOTA FOR EVERY TOKEN, 5 000.00
export const STAKING_QUOTA = 500_000;

export const stakingTokens: StakingToken[] = [
    { id: 'woo', name: 'Woo', logo: wooLogo, apr: { fix: 1007, defi: 340 }, min: 1000, terms: [30, 90, 120] },
    { id: 'axs', name: 'AXS', logo: axsLogo, apr: { fix: 1220, defi: 415 }, min: 2500, terms: [30, 90, 120] },
    { id: 'theta', name: 'Theta', logo: thetaLogo, apr: { fix: 890, defi: 290 }, min: 1000, terms: [30, 90, 120] },
    { id: 'nova', name: 'Nova', logo: novaLogo, apr: { fix: 760, defi: 255 }, min: 500, terms: [30, 90, 120] },
    { id: 'lumen', name: 'Lumen', logo: lumenLogo, apr: { fix: 640, defi: 210 }, min: 500, terms: [30, 90, 120] },
    { id: 'egt', name: 'EG Token', logo: egtLogo, apr: { fix: 1540, defi: 520 }, min: 1500, terms: [30, 90, 120] },
];

export const getTokenById = (id: string): StakingToken | undefined => stakingTokens.find(item => item.id === id);

// FROM 1007 TO 10.07%
export const formatRate = (rate: number): string => `${(rate / 100).toFixed(2)}%`;

// ILLUSTRATIVE REWARD IN CENTS, ROUNDED DOWN
export const getIllustrativeReward = (amount: number, rate: number, days: number): number => {
    return Math.floor(amount * rate * Math.max(0, days) / (10_000 * 365));
};
