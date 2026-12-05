import { GameCategory, GameDeveloper, GameGenre, type FAQ, type Game, type GameReview } from '@/typing/game';
import owlImage from '@/assets/img/game/gameTest.png';
import riderImage from '@/assets/img/Tournaments/game-icon.png';

export const games: Game[] = [
    {
        id: 'owlrise',
        title: 'Owlrise',
        developer: GameDeveloper.EARNGAMES,
        genre: GameGenre.ACTION,
        categories: [GameCategory.POPULAR],
        rating: 4.6,
        released: '2022-09-14',
        img: owlImage,
        description: 'Owlrise is a team arena game set among floating crystal islands. Choose a guardian, learn its abilities and work with your team to hold the towers. Short matches reward quick decisions, while ranked seasons keep returning players busy. Every guardian has its own skill tree and a collection of cosmetic items.',
    },
    {
        id: 'neon-rider',
        title: 'Neon Rider',
        developer: GameDeveloper.EARNGAMES,
        genre: GameGenre.ACTION,
        categories: [GameCategory.NEW, GameCategory.POPULAR],
        rating: 4.8,
        released: '2022-11-02',
        img: riderImage,
        description: 'Neon Rider is a fast racing game with combat. Tune your bike, pick a route through the night city and outrun rival crews. Tracks change every week, so there is always a new corner to master. Races can be played alone, with friends or inside a guild league.',
    },
    {
        id: 'crystal-trails',
        title: 'Crystal Trails',
        developer: GameDeveloper.NORTHLIGHT,
        genre: GameGenre.ADVENTURE,
        categories: [GameCategory.POPULAR],
        rating: 4.1,
        released: '2022-05-20',
        img: owlImage,
        description: 'Crystal Trails is a story adventure about a young explorer and a talking owl. Travel through five regions, solve light puzzles and collect pieces of an ancient map. The game saves every choice, and some paths open only on the second playthrough.',
    },
    {
        id: 'block-academy',
        title: 'Block Academy',
        developer: GameDeveloper.EARNGAMES,
        genre: GameGenre.EDUCATION,
        categories: [GameCategory.NEW],
        rating: 3.9,
        released: '2022-10-11',
        img: riderImage,
        description: 'Block Academy turns the basics of Web 3.0 into short missions. Build a small network, protect it from errors and see how blocks are connected. Each chapter ends with a quiz, and finished chapters unlock new tools for your own sandbox.',
    },
    {
        id: 'harvest-isle',
        title: 'Harvest Isle',
        developer: GameDeveloper.PIXELFORGE,
        genre: GameGenre.CASUAL,
        categories: [],
        rating: 3.8,
        released: '2021-12-03',
        img: owlImage,
        description: 'Harvest Isle is a calm farming game for short sessions. Grow rare plants, decorate your island and trade with neighbours. Seasonal events bring new seeds and visitors, and nothing is lost if you take a break for a week.',
    },
    {
        id: 'guild-siege',
        title: 'Guild Siege',
        developer: GameDeveloper.PIXELFORGE,
        genre: GameGenre.ACTION,
        categories: [GameCategory.POPULAR],
        rating: 4.4,
        released: '2022-03-28',
        img: riderImage,
        description: 'Guild Siege is a strategy game for groups of up to thirty players. Prepare defences during the day, attack rival fortresses at night and share the rewards with your guild. Roles are flexible, so builders, scouts and fighters are equally useful.',
    },
];

export const DEFAULT_GAME_ID = 'owlrise';

export const getGameById = (id: string | undefined): Game | undefined => {
    return games.find(item => item.id === (id || DEFAULT_GAME_ID));
};

export const getGameFAQ = (game: Game): FAQ[] => [
    {
        question: `How to play ${game.title}?`,
        answer: `Open the game page, read the short introduction and choose a starter set. The first matches explain the controls step by step. ${game.title} belongs to the ${game.genre.toLowerCase()} genre, so expect rounds built around it.`,
    },
    {
        question: 'How do I receive rewards while playing?',
        answer: 'Rewards are given for finished levels, daily tasks and tournaments. In this demo all rewards are fictional and have no monetary value.',
    },
    {
        question: 'How to use my NFT in a game?',
        answer: 'Items from your collection appear in the game inventory. Select an item there and equip it before a match. In this demo the collection is stored only in your browser.',
    },
    {
        question: 'Is it free to start?',
        answer: 'Yes. A starter set is available to every player. Items from the NFT Market only change the look and the play style.',
    },
];

export const getGameReviews = (game: Game): GameReview[] => [
    {
        id: `${game.id}-review-1`,
        name: 'Reshala Helex',
        rating: Math.min(5, Math.round(game.rating)),
        date: '2022-12-04',
        text: `${game.title} surprised me. The first hour is a bit slow, but after the third mission everything comes together and it is hard to stop.`,
    },
    {
        id: `${game.id}-review-2`,
        name: 'Gohar',
        rating: 4,
        date: '2022-11-21',
        text: `Good controls and a friendly community. I would like to see more maps, but ${game.title} is already worth trying with friends.`,
    },
    {
        id: `${game.id}-review-3`,
        name: 'Mwoodo',
        rating: 3,
        date: '2022-10-30',
        text: 'The visual style is great. Matchmaking sometimes takes too long in the evening, hope it gets better with the next update.',
    },
    {
        id: `${game.id}-review-4`,
        name: 'Surfside',
        rating: 5,
        date: '2022-10-12',
        text: 'Played it on the train every day for a week. Short rounds, clear rules and a nice sense of progress.',
    },
];
