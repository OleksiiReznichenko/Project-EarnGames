export type Course = {
    id: string,
    courseName: string,
    duration: string,
    // CENTS
    cost: number,
    link: string,
    lessons: number,
}

// COURSES ARE FREE TO JOIN IN THE DEMO, THE PRICE IS ILLUSTRATIVE
export const courses: Course[] = [
    { id: 'web3Developer', courseName: 'Web 3.0 Developer', duration: '1 year', cost: 100_000, link: '/courses/web3Developer', lessons: 48 },
    { id: 'gameplayTraining', courseName: 'Gameplay Training', duration: '3 months', cost: 30_000, link: '/courses/gameplayTraining', lessons: 12 },
    { id: 'gamedevTraining', courseName: 'GameDev Training', duration: '1 year', cost: 90_000, link: '/courses/gamedevTraining', lessons: 40 },
    { id: 'creativeTraining', courseName: 'Creatives Training', duration: '6 months', cost: 60_000, link: '/courses/creativeTraining', lessons: 24 },
    { id: 'web3Basics', courseName: 'Web 3.0 Basics', duration: '2 months', cost: 20_000, link: '/courses/web3Basics', lessons: 8 },
    { id: 'tradingBasics', courseName: 'Trading Basics', duration: '3 months', cost: 25_000, link: '/courses/tradingBasics', lessons: 12 },
];

export const getCourseById = (id: string | undefined): Course | undefined => courses.find(item => item.id === id);
