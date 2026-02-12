export interface User {
    id: number;
    authUserId: string;
    username: string;
    email: string;
    role: 'USER' | 'ADMIN';
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    address?: string;
    profileImaage?: string;
}
