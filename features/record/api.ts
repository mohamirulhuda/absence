import { api } from '@/lib/axios';
import { Students, Teachers } from './types';

export async function getTeachersOption(): Promise<Teachers[]> {
    await new Promise((r) => setTimeout(r, 300));
    return api.get('users').then(res => res.data.users);
}

export async function getStudentsByClass(classroom: string): Promise<Students[]> {
    await new Promise((r) => setTimeout(r, 300));
    return api.get('users').then(res => res.data.users);
}