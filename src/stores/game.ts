import { defineStore } from 'pinia'
import { type Banner, GameView, GameSortBY, GameCategories, type GameCategoryItem, GameCategory, GameGenre, GameDeveloper, type AllSubCategories, type Game, NFTType } from '@/typing/game'
import { games } from '@/data/games';
import { marketNFTs } from '@/data/nfts';
import type { NFT } from '@/typing/game';

interface State {
    banner: Banner[],
    activeBannerId: number,
    activeViewType: GameView,
    selectedSortType: GameSortBY,
    gameCategories: GameCategoryItem[],
    search: string,
    NFTTypes: NFTType[],
    selectedNFTType: NFTType
}

export const useGameStore = defineStore('gameStore', {
  state: (): State => ({
    banner: [
        {
          title: "Owlrise",
          description: "Team battles among floating crystal islands. Pick a guardian, hold the towers and climb the seasonal ladder.",
          img: "/img/mainMobile.png",
          gameId: "owlrise",
        },
        {
          title: "Neon Rider",
          description: "Night races with combat. Tune your bike, find a faster route and leave rival crews behind.",
          img: "/img/mainMobile2.png",
          gameId: "neon-rider",
        },
        {
          title: "Block Academy",
          description: "Short missions that explain the basics of Web 3.0 through building, testing and fixing a small network.",
          img: "/img/mainMobile.png",
          gameId: "block-academy",
        },
      ],
    activeBannerId: 0,
    activeViewType: GameView.COLUMN,
    selectedSortType: GameSortBY.RATING,
    gameCategories: [
      {
        title: GameCategories.CATEGORY,
        subtitles: [
          { name: GameCategory.ALL, picked: true }, 
          { name: GameCategory.NEW, picked: false }, 
          { name: GameCategory.POPULAR, picked: false }
        ]
      },
      {
        title: GameCategories.GENRE,
        subtitles: [
          { name: GameGenre.CASUAL, picked: false }, 
          { name: GameGenre.ADVENTURE, picked: false }, 
          { name: GameGenre.EDUCATION, picked: false },
          { name: GameGenre.ACTION, picked: false }

        ]
      },
      {
        title: GameCategories.DEVELOPER,
        subtitles: [
          { name: GameDeveloper.EARNGAMES, picked: false }, 
          { name: GameDeveloper.NORTHLIGHT, picked: false }, 
          { name: GameDeveloper.PIXELFORGE, picked: false },
        ]
      },
    ],
    search: '',
    NFTTypes: [NFTType.CHARACTERS, NFTType.WEAPON, NFTType.SKIN],
    selectedNFTType: NFTType.CHARACTERS,
  }),

  getters: {
    // GAMES THAT MATCH THE SEARCH AND EVERY PICKED CATEGORY
    games: (state): Game[] => {
      const picked = (title: GameCategories): string[] => {
        return state.gameCategories.find(item => item.title === title)?.subtitles
          .filter(item => item.picked && item.name !== GameCategory.ALL)
          .map(item => item.name) ?? [];
      };
      const categories = picked(GameCategories.CATEGORY);
      const genres = picked(GameCategories.GENRE);
      const developers = picked(GameCategories.DEVELOPER);
      const search = state.search.trim().toLowerCase();

      const list = games.filter(game =>
        (!categories.length || categories.some(item => game.categories.includes(item as GameCategory))) &&
        (!genres.length || genres.includes(game.genre)) &&
        (!developers.length || developers.includes(game.developer)) &&
        (!search || `${game.title} ${game.developer} ${game.genre}`.toLowerCase().includes(search))
      );

      const compare: Record<GameSortBY, (a: Game, b: Game) => number> = {
        [GameSortBY.RATING]: (a, b) => b.rating - a.rating,
        [GameSortBY.NEWEST]: (a, b) => b.released.localeCompare(a.released),
        [GameSortBY.OLDEST]: (a, b) => a.released.localeCompare(b.released),
        [GameSortBY.NAME]: (a, b) => a.title.localeCompare(b.title),
      };
      return list.sort(compare[state.selectedSortType]);
    },
    // SEARCH SUGGESTIONS
    suggestions: (state): Game[] => {
      const search = state.search.trim().toLowerCase();
      return search ? games.filter(item => item.title.toLowerCase().includes(search)).slice(0, 3) : [];
    },
  },

  actions: {
    setActiveBanner(id: number): void {
        this.$state.activeBannerId = id;
    },
    setActiveViewType(type: GameView): void {
      this.$state.activeViewType = type;
    },
    setSortType(type: GameSortBY): void {
      this.$state.selectedSortType = type;
    },
    setSearch(value: string): void {
      this.$state.search = value;
    },
    // CATEGORY ALLOWS ONE OPTION, OTHER GROUPS ALLOW ONE OPTION OR NONE
    pickCategories(cat: GameCategories, subCat: AllSubCategories, pick: boolean = true): void {
      const group = this.$state.gameCategories.find(item => item.title === cat);
      if (!group) return;

      group.subtitles.forEach(elem => {
        elem.picked = elem.name === subCat ? (pick && !(elem.picked && cat !== GameCategories.CATEGORY)) : false;
      });

      // "ALL" IS PICKED WHEN NOTHING ELSE IS
      if (cat === GameCategories.CATEGORY && !group.subtitles.some(elem => elem.picked)) {
        const all = group.subtitles.find(elem => elem.name === GameCategory.ALL);
        if (all) all.picked = true;
      }
    },
    resetCategories(): void {
      this.$state.gameCategories.forEach(group => group.subtitles.forEach(elem => elem.picked = elem.name === GameCategory.ALL));
      this.$state.search = '';
    },
    setActiveNFTType(type: NFTType): void {
      this.$state.selectedNFTType = type;
    },
    // ITEMS OF ONE GAME, FILTERED BY THE SELECTED TYPE
    getGameNFTs(gameId: string): NFT[] {
      const items = marketNFTs.filter(item => item.gameId === gameId);
      const filtered = items.filter(item => item.type === this.$state.selectedNFTType);
      return filtered.length ? filtered : items;
    }
  }
});
