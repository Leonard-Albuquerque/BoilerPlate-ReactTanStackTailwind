import { http, HttpResponse, delay } from 'msw';
import type { User } from '../modules/users/users.types';

const users: User[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
    { id: '3', name: 'Alice Johnson', email: 'alice@example.com' },
];

export const handlers = [
    http.get('/api/users', async ({ request }) => {
        await delay(800);
        const url = new URL(request.url);
        const q = url.searchParams.get('q')?.toLowerCase();

        if (q) {
            return HttpResponse.json(
                users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
            );
        }

        return HttpResponse.json(users);
    }),

    http.get('/api/users/:id', async ({ params }) => {
        await delay(500);
        const { id } = params;
        const user = users.find((u) => u.id === id);

        if (!user) {
            return new HttpResponse(null, { status: 404 });
        }

        return HttpResponse.json(user);
    }),

    http.put('/api/users/:id', async ({ params, request }) => {
        await delay(1000);
        const { id } = params;
        const body = (await request.json()) as { name: string };
        const userIndex = users.findIndex((u) => u.id === id);

        if (userIndex === -1) {
            return new HttpResponse(null, { status: 404 });
        }

        users[userIndex] = { ...users[userIndex], name: body.name };

        return HttpResponse.json(users[userIndex]);
    }),
];
