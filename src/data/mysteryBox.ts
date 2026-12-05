export type TicketColor = 'Blue' | 'Purple' | 'Orange';

export type Ticket = {
    color: TicketColor,
    className: string,
    title: string,
    rarity: string,
    tier: 'R' | 'SR' | 'SSR',
    count: number,
    nftId: string,
}

// FREE FICTIONAL REWARDS, EVERY BOX CONTAINS ONE OF THEM IN A FIXED ORDER.
// THE TIER ON THE BADGE FOLLOWS THE RARITY, COUNT IS THE FICTIONAL SUPPLY, NOT A CHANCE
export const tickets: Record<TicketColor, Ticket> = {
    Blue: { color: 'Blue', className: 'blue', title: 'Blue Gen 0 Hero Ticket', rarity: 'Common', tier: 'R', count: 700, nftId: 'hero-ticket-blue' },
    Purple: { color: 'Purple', className: 'purple', title: 'Purple Gen 0 Hero Ticket', rarity: 'Rare', tier: 'SR', count: 200, nftId: 'hero-ticket-purple' },
    Orange: { color: 'Orange', className: 'orange', title: 'Orange Gen 0 Hero Ticket', rarity: 'Legendary', tier: 'SSR', count: 100, nftId: 'hero-ticket-orange' },
};

export const getTicketByNFT = (nftId: string): Ticket => {
    return Object.values(tickets).find(item => item.nftId === nftId) ?? tickets.Blue;
};

// THE SAME DECORATIVE ORDER OF CARDS IN THE ROLL EVERY TIME, THE 17TH CARD IS THE REWARD
export const ROLL_PATTERN: TicketColor[] = ['Blue', 'Purple', 'Blue', 'Orange', 'Blue', 'Purple', 'Blue', 'Blue', 'Orange', 'Purple', 'Blue', 'Purple', 'Blue', 'Orange', 'Blue', 'Purple'];
