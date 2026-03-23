import { queryOptions } from '@tanstack/react-query';
import { usersRepository } from './users.repository';
import { usersKeys } from './users.keys';

export const usersOptions = {
    list: (q?: string) =>
        queryOptions({
            queryKey: usersKeys.list(q),
            queryFn: () => usersRepository.list(q),
        }),
    detail: (id: string) =>
        queryOptions({
            queryKey: usersKeys.detail(id),
            queryFn: () => usersRepository.detail(id),
        }),
};
