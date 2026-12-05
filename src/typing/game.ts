type Banner = {
    title: string,
    description: string,
    img: string,
    gameId: string,
}

enum GameView {
  COLUMN = 'COLUMN',
  ROW = 'ROW'
}

enum GameSortBY {
    RATING="Rating",
    NEWEST="Newest",
    OLDEST="Oldest",
    NAME="Name",
}

type GameCategoryItem = {
    title: GameCategories,
    subtitles: PickedGameSubCategory[]
}

type SetOptionsType = PickedGameSubCategory & {
    category: GameCategories,
}

type AllSubCategories = GameCategory | GameGenre | GameDeveloper;

enum GameCategories {
    CATEGORY = 'Category',
    GENRE = 'Genre',
    DEVELOPER = 'Developer'
}

type PickedGameSubCategory = {
    name: GameCategory | GameGenre | GameDeveloper,
    picked: boolean
}

enum GameCategory {
    ALL = 'All',
    NEW = 'New',
    POPULAR = 'Popular'
}

enum GameGenre {
    CASUAL = 'Casual',
    ADVENTURE = 'Adventure',
    EDUCATION = 'Education',
    ACTION = 'Action',
}

enum GameDeveloper {
    EARNGAMES = 'EarnGames',
    NORTHLIGHT = 'Northlight',
    PIXELFORGE = 'Pixelforge',
}

type FAQ = {
    question: string,
    answer: string,
}

enum NFTType {
    CHARACTERS = 'Characters',
    WEAPON = 'Weapon',
    SKIN = 'Skin'
}

enum NFTStatus {
    BUYNOW = 'Buy now',
    AUCTION = 'On auction'
}

enum NFTSortBY {
    RECENTLYCREATED = 'Recently created',
    ENDINGSOON = 'Ending soon',
    PRICELOWTOHIGH = 'Price low to high',
    PRICEHIGHTOLOW = 'Price high to low',
    HIGHESTLASTSALE = 'Highest last sale',
    OLDEST = 'Oldest',
}

type Game = {
    id: string,
    title: string,
    developer: GameDeveloper,
    genre: GameGenre,
    categories: GameCategory[],
    rating: number,
    released: string,
    img: string,
    description: string,
}

type GameReview = {
    id: string,
    name: string,
    rating: number,
    date: string,
    text: string,
}

type NFTCharacteristic = {
    name: string,
    value: number,
    percent: number,
}

type NFTHistory = {
    name: string,
    action: string,
    price: number,
    time: string,
}

// PRICES ARE STORED AS INTEGER CENTS
type NFT = {
    id: string,
    name: string,
    collection: string,
    type: NFTType,
    status: NFTStatus,
    chain: string,
    gameId: string,
    creator: string,
    price: number,
    lastSale: number,
    created: string,
    endsIn: { days: number, hours: number, min: number },
    img: string,
    description: string,
    characteristics: NFTCharacteristic[],
    history: NFTHistory[],
    tokenId: string,
    views: number,
    favorites: number,
}

export type {
    Banner,
    GameView as GameViewType,
    GameCategoryItem,
    AllSubCategories,
    PickedGameSubCategory,
    GameCategories as GameCategoriesType,
    SetOptionsType,
    FAQ,
    Game,
    GameReview,
    NFT,
}

export { 
    GameView,
    GameSortBY,
    GameCategories,
    GameCategory,
    GameGenre,
    GameDeveloper,
    NFTType,
    NFTStatus,
    NFTSortBY
}
