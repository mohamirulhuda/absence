export type Role = 'admin' | 'guru';

export interface User {
    id: number;
    name: string;
    email: string;
    role: Role;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
}