export default interface User {
    id: string;
    username: string;
    status: string;
    bio: string;
    email: string;
    phone: string;
    // CENTS
    balance: number;
    balanceText: string;
    avatar: string;
    profileBanner: string;
}
