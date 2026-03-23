import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usersOptions } from './users.options';
import { usersRepository } from './users.repository';
import { usersKeys } from './users.keys';
import type { UpdateUserPayload } from './users.types';

export const useUsersList = (q?: string) => {
    return useQuery(usersOptions.list(q));
};

export const useUserDetail = (id: string) => {
    return useQuery(usersOptions.detail(id));
};

export const useUpdateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: UpdateUserPayload }) =>
            usersRepository.update(id, payload),
        onSuccess: (updatedUser) => {
            // Update individual detail in cache
            queryClient.setQueryData(usersKeys.detail(updatedUser.id), updatedUser);

            // Invalidate lists to ensure consistency
            queryClient.invalidateQueries({ queryKey: usersKeys.lists() });
        },
    });
};
