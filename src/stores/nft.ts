import { defineStore } from 'pinia';
import type { ActionResult, OfferNFT, OwnedNFT } from '@/typing/demo';
import { NFTSortBY, NFTStatus, type NFT } from '@/typing/game';
import { getNFTById, marketNFTs, mysteryBoxRewards } from '@/data/nfts';
import { formatMoney, isValidAmount, parseMoney } from '@/services/demo/money';
import { useDemoStore } from '@/stores/demo';
import { useWalletStore } from '@/stores/wallet';

export type FilterGroup = 'status' | 'type' | 'collection' | 'chain';

interface State {
    filters: Record<FilterGroup, string[]>,
    minPrice: string,
    maxPrice: string,
    sortType: NFTSortBY,
}

// DATE OF THE LAST DAY WHEN AN OFFER IS STILL ACTIVE
const getToday = (): string => new Date().toISOString().slice(0, 10);

export const useNFTStore = defineStore('nftStore', {
    state: (): State => ({
        filters: {
            status: [],
            type: [],
            collection: [],
            chain: [],
        },
        minPrice: '',
        maxPrice: '',
        sortType: NFTSortBY.RECENTLYCREATED,
    }),

    getters: {
        // OPTIONS OF THE MARKET FILTERS
        options: (): Record<FilterGroup, string[]> => ({
            status: Object.values(NFTStatus),
            type: [...new Set(marketNFTs.map(item => item.type as string))],
            collection: [...new Set(marketNFTs.map(item => item.collection))],
            chain: [...new Set(marketNFTs.map(item => item.chain))],
        }),
        list(state): NFT[] {
            const min = parseMoney(state.minPrice);
            const max = parseMoney(state.maxPrice);
            const { status, type, collection, chain } = state.filters;

            const filtered = marketNFTs.filter(item =>
                (!status.length || status.includes(item.status)) &&
                (!type.length || type.includes(item.type)) &&
                (!collection.length || collection.includes(item.collection)) &&
                (!chain.length || chain.includes(item.chain)) &&
                (min === null || item.price >= min) &&
                (max === null || item.price <= max)
            );

            const getEnding = (item: NFT): number => {
                if (item.status !== NFTStatus.AUCTION) return Number.MAX_SAFE_INTEGER;
                return item.endsIn.days * 1440 + item.endsIn.hours * 60 + item.endsIn.min;
            };

            const compare: Record<NFTSortBY, (a: NFT, b: NFT) => number> = {
                [NFTSortBY.RECENTLYCREATED]: (a, b) => b.created.localeCompare(a.created),
                [NFTSortBY.OLDEST]: (a, b) => a.created.localeCompare(b.created),
                [NFTSortBY.ENDINGSOON]: (a, b) => getEnding(a) - getEnding(b),
                [NFTSortBY.PRICELOWTOHIGH]: (a, b) => a.price - b.price,
                [NFTSortBY.PRICEHIGHTOLOW]: (a, b) => b.price - a.price,
                [NFTSortBY.HIGHESTLASTSALE]: (a, b) => b.lastSale - a.lastSale,
            };

            return filtered.sort(compare[state.sortType]);
        },
        owned: (): { nft: NFT, data: OwnedNFT }[] => {
            return useDemoStore().ownedNFTs.flatMap(data => {
                const nft = getNFTById(data.id);
                return nft ? [{ nft, data }] : [];
            });
        },
        activeOffers: (): OfferNFT[] => useDemoStore().offers.filter(item => item.status === 'active'),
    },

    actions: {
        toggleFilter(group: FilterGroup, value: string): void {
            const current = this.filters[group];
            this.filters[group] = current.includes(value) ? current.filter(item => item !== value) : [...current, value];
        },
        resetFilters(): void {
            this.filters = { status: [], type: [], collection: [], chain: [] };
            this.minPrice = '';
            this.maxPrice = '';
        },
        setPriceRange(min: string, max: string): ActionResult {
            const minValue = min === '' ? null : parseMoney(min);
            const maxValue = max === '' ? null : parseMoney(max);

            if ((min !== '' && minValue === null) || (max !== '' && maxValue === null)) {
                return { ok: false, message: 'Enter a valid price range.' };
            }
            if (minValue !== null && maxValue !== null && minValue > maxValue) {
                return { ok: false, message: 'The minimum price is higher than the maximum one.' };
            }

            this.minPrice = min;
            this.maxPrice = max;
            return { ok: true, message: 'Price filter applied.' };
        },
        setSortType(type: NFTSortBY): void {
            this.sortType = type;
        },
        isOwned(id: string): boolean {
            return useDemoStore().ownedNFTs.some(item => item.id === id);
        },
        getActiveOffer(nftId: string): OfferNFT | undefined {
            return useDemoStore().offers.find(item => item.nftId === nftId && item.status === 'active');
        },
        buy(id: string): ActionResult {
            const demoStore = useDemoStore();
            const nft = marketNFTs.find(item => item.id === id);

            if (!nft) return { ok: false, message: 'This item is not available.' };
            if (this.isOwned(id)) return { ok: false, message: 'This item is already in your collection.' };
            if (nft.status !== NFTStatus.BUYNOW) return { ok: false, message: 'This item accepts offers only.' };

            const result = useWalletStore().applyTransaction({
                id: `nft-purchase-${id}`,
                type: 'nft',
                title: nft.name,
                amount: -nft.price,
                fee: 0,
            });
            if (!result.ok) return result;

            demoStore.ownedNFTs.push({ id, source: 'purchase', date: Date.now() });
            return { ok: true, message: `${nft.name} is now in your collection.` };
        },
        // THE OFFERED AMOUNT IS RESERVED UNTIL THE OFFER IS CANCELLED OR EXPIRES
        makeOffer(operationId: string, nftId: string, amount: number | null, expires: string): ActionResult {
            const demoStore = useDemoStore();
            const nft = marketNFTs.find(item => item.id === nftId);

            if (!nft || nft.status !== NFTStatus.AUCTION) return { ok: false, message: 'This item does not accept offers.' };
            if (this.isOwned(nftId)) return { ok: false, message: 'This item is already in your collection.' };
            if (this.getActiveOffer(nftId)) return { ok: false, message: 'You already have an active offer for this item.' };
            if (!isValidAmount(amount)) return { ok: false, message: 'Enter a valid amount.' };
            if (!/^\d{4}-\d{2}-\d{2}$/.test(expires) || Number.isNaN(Date.parse(expires)) || expires < getToday()) {
                return { ok: false, message: 'Choose today or a later date.' };
            }

            const result = useWalletStore().applyTransaction({
                id: `${operationId}-hold`,
                type: 'offer',
                title: `Offer for ${nft.name}`,
                amount: -amount,
                fee: 0,
            });
            if (!result.ok) return result;

            demoStore.offers.push({ id: operationId, nftId, amount, expires, status: 'active' });
            return { ok: true, message: `Offer of $ ${formatMoney(amount)} placed. The amount is reserved.` };
        },
        cancelOffer(id: string): ActionResult {
            const offer = useDemoStore().offers.find(item => item.id === id && item.status === 'active');
            if (!offer) return { ok: false, message: 'This offer is not active.' };

            const result = useWalletStore().applyTransaction({
                id: `${id}-release`,
                type: 'offer',
                title: `Offer released, ${getNFTById(offer.nftId)?.name ?? 'item'}`,
                amount: offer.amount,
                fee: 0,
            });
            if (!result.ok) return result;

            offer.status = 'cancelled';
            return { ok: true, message: 'The offer is cancelled and the amount is available again.' };
        },
        releaseExpiredOffers(): void {
            const today = getToday();
            this.activeOffers.filter(item => item.expires < today).forEach(item => this.cancelOffer(item.id));
        },
        // REWARD OF THE NEXT BOX, THE LAST ONE IS SHOWN AGAIN WHEN EVERYTHING IS COLLECTED
        getNextReward(): NFT {
            const index = Math.min(useDemoStore().openedBoxes, mysteryBoxRewards.length - 1);
            return getNFTById(mysteryBoxRewards[index]) as NFT;
        },
        // ADD THE REWARD TO THE INVENTORY, EVERY REWARD CAN BE RECEIVED ONLY ONCE
        claimReward(id: string): ActionResult {
            const demoStore = useDemoStore();

            if (!mysteryBoxRewards.includes(id)) return { ok: false, message: 'This reward does not exist.' };
            if (this.isOwned(id)) return { ok: false, message: 'This reward is already in your collection.' };
            if (mysteryBoxRewards[demoStore.openedBoxes] !== id) return { ok: false, message: 'This reward is not available yet.' };

            demoStore.ownedNFTs.push({ id, source: 'mysteryBox', date: Date.now() });
            demoStore.openedBoxes += 1;
            return { ok: true, message: `${getNFTById(id)?.name} is added to your collection.` };
        }
    }
});
