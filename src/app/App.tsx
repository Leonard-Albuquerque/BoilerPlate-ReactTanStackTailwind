import { useState } from 'react';
import { useUsersList, useUserDetail, useUpdateUser } from '../modules/users/users.hooks';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';

export default function App() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

    const { data: users, isLoading, error } = useUsersList(searchTerm);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', fontFamily: 'system-ui' }}>
            <header>
                <h1>TanStack Query Repo Pattern</h1>
                <div style={{ marginBottom: '2rem' }}>
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ccc' }}
                    />
                </div>
            </header>

            <main style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <section>
                    <h2>Users List</h2>
                    {isLoading && <LoadingState />}
                    {error && <ErrorState error={error as Error} />}
                    {users && users.length === 0 && <p>No users found.</p>}
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {users?.map((user) => (
                            <li
                                key={user.id}
                                onClick={() => setSelectedUserId(user.id)}
                                style={{
                                    padding: '1rem',
                                    borderBottom: '1px solid #eee',
                                    cursor: 'pointer',
                                    background: selectedUserId === user.id ? '#f0f7ff' : 'transparent',
                                }}
                            >
                                <strong>{user.name}</strong>
                                <br />
                                <small style={{ color: '#666' }}>{user.email}</small>
                            </li>
                        ))}
                    </ul>
                </section>

                <section>
                    <h2>User Detail</h2>
                    {selectedUserId ? (
                        <UserDetailView id={selectedUserId} />
                    ) : (
                        <p style={{ color: '#999', fontStyle: 'italic' }}>Select a user to see details</p>
                    )}
                </section>
            </main>
        </div>
    );
}

function UserDetailView({ id }: { id: string }) {
    const { data: user, isLoading, error } = useUserDetail(id);
    const updateUser = useUpdateUser();
    const [newName, setNewName] = useState('');

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newName) return;
        updateUser.mutate(
            { id, payload: { name: newName } },
            {
                onSuccess: () => {
                    setNewName('');
                    alert('User updated!');
                },
            }
        );
    };

    if (isLoading) return <LoadingState />;
    if (error) return <ErrorState error={error as Error} />;
    if (!user) return <p>User not found.</p>;

    return (
        <div style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
            <p>
                <strong>ID:</strong> {user.id}
            </p>
            <p>
                <strong>Name:</strong> {user.name}
            </p>
            <p>
                <strong>Email:</strong> {user.email}
            </p>

            <hr style={{ margin: '1.5rem 0', borderColor: '#eee' }} />

            <form onSubmit={handleUpdate}>
                <h3>Update Name</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="New name..."
                        style={{ flex: 1, padding: '0.5rem' }}
                    />
                    <button
                        type="submit"
                        disabled={updateUser.isPending}
                        style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
                    >
                        {updateUser.isPending ? 'Saving...' : 'Update'}
                    </button>
                </div>
                {updateUser.isError && (
                    <p style={{ color: 'red', fontSize: '0.8rem' }}>{(updateUser.error as Error).message}</p>
                )}
            </form>
        </div>
    );
}
