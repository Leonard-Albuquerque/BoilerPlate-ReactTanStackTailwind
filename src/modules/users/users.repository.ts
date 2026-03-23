import { http } from '../../lib/http';
import type { User, UpdateUserPayload } from './users.types';

export const usersRepository = {
    list: (q?: string) => {
        const searchParams = new URLSearchParams();
        if (q) searchParams.append('q', q);
        const queryString = searchParams.toString();
        const url = `/api/users${queryString ? `?${queryString}` : ''}`;
        return http.get<User[]>(url);
    },

    detail: (id: string) => {
        return http.get<User>(`/api/users/${id}`);
    },

    update: (id: string, payload: UpdateUserPayload) => {
        return http.put<User>(`/api/users/${id}`, payload);
    },
};
