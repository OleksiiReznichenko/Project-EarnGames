import { NFTStatus, NFTType, type NFT } from '@/typing/game';
import apeImage from '@/assets/img/nft/nftInfoMobile.png';
import owlImage from '@/assets/img/game/gameTest.png';
import riderImage from '@/assets/img/Tournaments/game-icon.png';
import blueTicket from '@/assets/img/MysteryBox/card-blue.png';
import orangeTicket from '@/assets/img/MysteryBox/card-orange.png';
import purpleTicket from '@/assets/img/MysteryBox/card-purple.png';

// FICTIONAL RATE, USED ONLY TO SHOW AN APPROXIMATE ETH VALUE. 1 ETH = 1500.00
export const DEMO_ETH_RATE = 150_000;

type Draft = Pick<NFT, 'id' | 'name' | 'collection' | 'type' | 'status' | 'chain' | 'gameId' | 'price' | 'lastSale' | 'created' | 'img' | 'description'>;

// SECONDARY DETAILS ARE DERIVED FROM THE POSITION, SO THEY ARE ALWAYS THE SAME
const createNFT = (draft: Draft, index: number): NFT => ({
    ...draft,
    creator: 'Win_NFT_Hero',
    tokenId: String(5059 + index * 37),
    views: 7 + index * 11,
    favorites: 7 + index * 3,
    endsIn: { days: 2 + index % 4, hours: 21 - index, min: 57 - index * 3 },
    characteristics: [
        { name: 'mdef', value: 4 + index % 5, percent: 7.52 + index },
        { name: 'powerSpeed', value: 8 - index % 4, percent: 88.65 - index * 2 },
        { name: 'powerMax', value: 5 + index % 3, percent: 27.22 + index },
        { name: 'atk', value: 6 + index % 4, percent: 15.84 + index },
    ],
    history: [
        { name: 'surfside', action: 'Purchased', price: draft.lastSale, time: '2022-11-18 14:31' },
        { name: 'Gohar', action: 'Purchased', price: Math.round(draft.lastSale * 0.9), time: '2022-10-02 09:12' },
        { name: 'Win_NFT_Hero', action: 'Created', price: 0, time: `${draft.created} 10:00` },
    ],
});

const drafts: Draft[] = [
    {
        id: 'halo-mokey',
        name: 'Mokey',
        collection: 'Halo Club',
        type: NFTType.CHARACTERS,
        status: NFTStatus.AUCTION,
        chain: 'EG Chain',
        gameId: 'owlrise',
        price: 8755,
        lastSale: 7900,
        created: '2022-09-12',
        img: apeImage,
        description: 'Mokey is a relaxed trickster from the Halo Club. He prefers sunny arenas, loud shirts and fights that end before lunch.',
    },
    {
        id: 'crystal-owl',
        name: 'Crystal Owl',
        collection: 'Crystal Guardians',
        type: NFTType.CHARACTERS,
        status: NFTStatus.BUYNOW,
        chain: 'EG Chain',
        gameId: 'owlrise',
        price: 12900,
        lastSale: 11800,
        created: '2022-10-04',
        img: owlImage,
        description: 'Crystal Owl watches over the northern island. Its calm stare slows down rivals and gives the team time to regroup.',
    },
    {
        id: 'night-rider',
        name: 'Night Rider',
        collection: 'Neon Crew',
        type: NFTType.SKIN,
        status: NFTStatus.BUYNOW,
        chain: 'EG Chain',
        gameId: 'neon-rider',
        price: 24500,
        lastSale: 23000,
        created: '2022-11-02',
        img: riderImage,
        description: 'A full riding suit with animated light strips. Visible in the garage, on the track and on the winners podium.',
    },
    {
        id: 'halo-drifter',
        name: 'Drifter',
        collection: 'Halo Club',
        type: NFTType.CHARACTERS,
        status: NFTStatus.BUYNOW,
        chain: 'Test Chain',
        gameId: 'crystal-trails',
        price: 4550,
        lastSale: 4100,
        created: '2022-06-18',
        img: apeImage,
        description: 'Drifter never stays on one island for long. He knows every shortcut and shares them with his teammates.',
    },
    {
        id: 'frost-feather',
        name: 'Frost Feather',
        collection: 'Crystal Guardians',
        type: NFTType.WEAPON,
        status: NFTStatus.AUCTION,
        chain: 'EG Chain',
        gameId: 'owlrise',
        price: 6300,
        lastSale: 5900,
        created: '2022-08-27',
        img: owlImage,
        description: 'A light throwing weapon made of frozen feathers. Best used from a distance, where its cold trail is easier to see.',
    },
    {
        id: 'volt-blade',
        name: 'Volt Blade',
        collection: 'Neon Crew',
        type: NFTType.WEAPON,
        status: NFTStatus.BUYNOW,
        chain: 'Test Chain',
        gameId: 'guild-siege',
        price: 18250,
        lastSale: 17400,
        created: '2022-07-09',
        img: riderImage,
        description: 'Volt Blade charges with every metre of the race. A full charge opens a short boost lane for the whole crew.',
    },
    {
        id: 'halo-captain',
        name: 'Captain',
        collection: 'Halo Club',
        type: NFTType.SKIN,
        status: NFTStatus.AUCTION,
        chain: 'EG Chain',
        gameId: 'guild-siege',
        price: 30900,
        lastSale: 28500,
        created: '2022-11-20',
        img: apeImage,
        description: 'A captain outfit for guild leaders. It adds a small banner above the character during evening sieges.',
    },
    {
        id: 'dawn-keeper',
        name: 'Dawn Keeper',
        collection: 'Crystal Guardians',
        type: NFTType.SKIN,
        status: NFTStatus.BUYNOW,
        chain: 'Test Chain',
        gameId: 'crystal-trails',
        price: 9900,
        lastSale: 9100,
        created: '2022-05-30',
        img: owlImage,
        description: 'A warm set of feathers for morning walks. Changes colour when the story reaches a new region.',
    },
    {
        id: 'turbo-fox',
        name: 'Turbo Fox',
        collection: 'Neon Crew',
        type: NFTType.CHARACTERS,
        status: NFTStatus.AUCTION,
        chain: 'EG Chain',
        gameId: 'neon-rider',
        price: 15100,
        lastSale: 14200,
        created: '2022-10-29',
        img: riderImage,
        description: 'Turbo Fox is the youngest pilot of the crew. She takes corners late and almost always gets away with it.',
    },
];

// FREE MYSTERY BOX REWARDS, NOT FOR SALE
const rewardDrafts: Draft[] = [
    {
        id: 'hero-ticket-orange',
        name: 'Orange Hero Ticket',
        collection: 'Hero Tickets',
        type: NFTType.CHARACTERS,
        status: NFTStatus.BUYNOW,
        chain: 'EG Chain',
        gameId: 'owlrise',
        price: 0,
        lastSale: 0,
        created: '2022-12-01',
        img: orangeTicket,
        description: 'A legendary ticket for a starter hero. Free reward from the demo Mystery Box, it cannot be sold.',
    },
    {
        id: 'hero-ticket-blue',
        name: 'Blue Hero Ticket',
        collection: 'Hero Tickets',
        type: NFTType.CHARACTERS,
        status: NFTStatus.BUYNOW,
        chain: 'EG Chain',
        gameId: 'owlrise',
        price: 0,
        lastSale: 0,
        created: '2022-12-01',
        img: blueTicket,
        description: 'A common ticket for a starter hero. Free reward from the demo Mystery Box, it cannot be sold.',
    },
    {
        id: 'hero-ticket-purple',
        name: 'Purple Hero Ticket',
        collection: 'Hero Tickets',
        type: NFTType.CHARACTERS,
        status: NFTStatus.BUYNOW,
        chain: 'EG Chain',
        gameId: 'owlrise',
        price: 0,
        lastSale: 0,
        created: '2022-12-01',
        img: purpleTicket,
        description: 'A rare ticket for a starter hero. Free reward from the demo Mystery Box, it cannot be sold.',
    },
];

export const marketNFTs: NFT[] = drafts.map(createNFT);
export const rewardNFTs: NFT[] = rewardDrafts.map((item, index) => createNFT(item, drafts.length + index));

// ORDER OF THE REWARDS IS PREDEFINED
export const mysteryBoxRewards: string[] = rewardNFTs.map(item => item.id);

export const DEFAULT_NFT_ID = 'halo-mokey';

export const getNFTById = (id: string | undefined): NFT | undefined => {
    const target = id || DEFAULT_NFT_ID;
    return [...marketNFTs, ...rewardNFTs].find(item => item.id === target);
};
