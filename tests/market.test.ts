import { describe, expect, it, vi } from 'vitest';
import { NFTSortBY, NFTStatus } from '@/typing/game';
import { getNFTById, marketNFTs, mysteryBoxRewards } from '@/data/nfts';
import { useDemoStore } from '@/stores/demo';
import { useNFTStore } from '@/stores/nft';
import { useWalletStore } from '@/stores/wallet';

const buyNowItem = marketNFTs.find(item => item.status === NFTStatus.BUYNOW && item.id !== 'halo-drifter')!;
const auctionItem = marketNFTs.find(item => item.status === NFTStatus.AUCTION)!;

describe('NFT market', () => {
    it('filters and sorts the catalogue', () => {
        const nftStore = useNFTStore();

        nftStore.toggleFilter('status', NFTStatus.AUCTION);
        expect(nftStore.list.length).toBeGreaterThan(0);
        expect(nftStore.list.every(item => item.status === NFTStatus.AUCTION)).toBe(true);

        nftStore.resetFilters();
        nftStore.setSortType(NFTSortBY.PRICELOWTOHIGH);
        const prices = nftStore.list.map(item => item.price);
        expect(prices).toEqual([...prices].sort((a, b) => a - b));

        expect(nftStore.setPriceRange('100', '50').ok).toBe(false);
        expect(nftStore.setPriceRange('abc', '').ok).toBe(false);
        expect(nftStore.setPriceRange('50', '100').ok).toBe(true);
        expect(nftStore.list.every(item => item.price >= 5_000 && item.price <= 10_000)).toBe(true);
    });

    it('buys an item, charges the balance and adds it to the collection', () => {
        const nftStore = useNFTStore();
        const walletStore = useWalletStore();

        const result = nftStore.buy(buyNowItem.id);

        expect(result.ok).toBe(true);
        expect(walletStore.balance).toBe(100_000 - buyNowItem.price);
        expect(nftStore.isOwned(buyNowItem.id)).toBe(true);
        expect(nftStore.owned.map(item => item.nft.id)).toContain(buyNowItem.id);
        expect(walletStore.transactions[0]).toMatchObject({ type: 'nft', amount: -buyNowItem.price });
    });

    it('never buys the same item twice', () => {
        const nftStore = useNFTStore();
        const walletStore = useWalletStore();

        nftStore.buy(buyNowItem.id);
        const second = nftStore.buy(buyNowItem.id);

        expect(second.ok).toBe(false);
        expect(walletStore.balance).toBe(100_000 - buyNowItem.price);
        expect(useDemoStore().ownedNFTs.filter(item => item.id === buyNowItem.id)).toHaveLength(1);
    });

    it('does not buy without enough funds', () => {
        const nftStore = useNFTStore();
        const walletStore = useWalletStore();
        walletStore.withdraw('empty', walletStore.getMaxWithdrawal());

        const result = nftStore.buy(buyNowItem.id);

        expect(result.ok).toBe(false);
        expect(nftStore.isOwned(buyNowItem.id)).toBe(false);
        expect(walletStore.balance).toBe(0);
    });

    it('does not sell auction items or unknown items directly', () => {
        const nftStore = useNFTStore();

        expect(nftStore.buy(auctionItem.id).ok).toBe(false);
        expect(nftStore.buy('missing-item').ok).toBe(false);
        expect(nftStore.buy('halo-drifter').ok).toBe(false);
    });

    it('reserves the amount of an offer and returns it on cancel', () => {
        const nftStore = useNFTStore();
        const walletStore = useWalletStore();
        const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);

        expect(nftStore.makeOffer('offer-1', auctionItem.id, 2_000, tomorrow).ok).toBe(true);
        expect(walletStore.balance).toBe(98_000);
        expect(nftStore.makeOffer('offer-2', auctionItem.id, 2_000, tomorrow).ok).toBe(false);

        expect(nftStore.cancelOffer('offer-1').ok).toBe(true);
        expect(nftStore.cancelOffer('offer-1').ok).toBe(false);
        expect(walletStore.balance).toBe(100_000);
    });

    it('validates offers', () => {
        const nftStore = useNFTStore();
        const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);

        expect(nftStore.makeOffer('o1', auctionItem.id, 0, tomorrow).ok).toBe(false);
        expect(nftStore.makeOffer('o2', auctionItem.id, 1_000, '2000-01-01').ok).toBe(false);
        expect(nftStore.makeOffer('o3', auctionItem.id, 1_000, 'soon').ok).toBe(false);
        expect(nftStore.makeOffer('o4', buyNowItem.id, 1_000, tomorrow).ok).toBe(false);
        expect(nftStore.makeOffer('o5', auctionItem.id, 500_000, tomorrow).ok).toBe(false);
    });

    it('releases expired offers', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-03-01T10:00:00Z'));
        const nftStore = useNFTStore();
        const walletStore = useWalletStore();

        nftStore.makeOffer('offer-old', auctionItem.id, 3_000, '2026-03-02');
        vi.setSystemTime(new Date('2026-03-05T10:00:00Z'));
        nftStore.releaseExpiredOffers();

        expect(nftStore.activeOffers).toHaveLength(0);
        expect(walletStore.balance).toBe(100_000);
        vi.useRealTimers();
    });

    it('releases an expired offer only once', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-03-01T10:00:00Z'));
        const nftStore = useNFTStore();
        const walletStore = useWalletStore();

        nftStore.makeOffer('offer-once', auctionItem.id, 3_000, '2026-03-02');
        vi.setSystemTime(new Date('2026-03-05T10:00:00Z'));
        nftStore.releaseExpiredOffers();
        nftStore.releaseExpiredOffers();
        expect(nftStore.cancelOffer('offer-once').ok).toBe(false);

        const releases = useDemoStore().transactions.filter(item => item.id === 'offer-once-release');
        expect(releases).toHaveLength(1);
        expect(walletStore.balance).toBe(100_000);
        vi.useRealTimers();
    });

    it('returns the reserved amount of an expired offer before spending', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-03-01T10:00:00Z'));
        const nftStore = useNFTStore();
        const walletStore = useWalletStore();

        nftStore.makeOffer('offer-spent', auctionItem.id, 30_000, '2026-03-02');
        expect(walletStore.balance).toBe(70_000);

        // THE OFFER EXPIRED WHILE THE PAGE STAYED OPEN, THE FULL BALANCE CAN BE SPENT AGAIN
        vi.setSystemTime(new Date('2026-03-05T10:00:00Z'));
        expect(walletStore.donate('donation-after-expiry', 90_000, 'mwoodo').ok).toBe(true);
        expect(nftStore.activeOffers).toHaveLength(0);
        expect(walletStore.balance).toBe(10_000);
        vi.useRealTimers();
    });
});

describe('mystery box', () => {
    it('gives the predefined rewards in order', () => {
        const nftStore = useNFTStore();

        for (const id of mysteryBoxRewards) {
            expect(nftStore.getNextReward().id).toBe(id);
            expect(nftStore.claimReward(id).ok).toBe(true);
        }
        expect(useDemoStore().openedBoxes).toBe(mysteryBoxRewards.length);
        expect(nftStore.getNextReward().id).toBe(mysteryBoxRewards.at(-1));
    });

    it('never adds the same reward twice and costs nothing', () => {
        const nftStore = useNFTStore();
        const first = mysteryBoxRewards[0]!;

        expect(nftStore.claimReward(first).ok).toBe(true);
        expect(nftStore.claimReward(first).ok).toBe(false);
        expect(nftStore.claimReward(mysteryBoxRewards[2]!).ok).toBe(false);
        expect(nftStore.claimReward('crystal-owl').ok).toBe(false);
        expect(useDemoStore().ownedNFTs.filter(item => item.id === first)).toHaveLength(1);
        expect(useWalletStore().balance).toBe(100_000);
        expect(getNFTById(first)?.price).toBe(0);
    });
});
