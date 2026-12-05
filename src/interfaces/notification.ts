export default interface NotificationInfo {
    icon: string;
    title: string;
    description: string;
    importantDescription: string;
}

// SHORT MESSAGE ABOUT THE RESULT OF AN ACTION
export interface ToastInfo {
    id: number;
    title: string;
    description: string;
    isError: boolean;
}
