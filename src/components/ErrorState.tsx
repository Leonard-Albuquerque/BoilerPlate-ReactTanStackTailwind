interface ErrorStateProps {
    error: Error;
    reset?: () => void;
}

export function ErrorState({ error, reset }: ErrorStateProps) {
    return (
        <div style={{ padding: '1rem', border: '1px solid #ff4d4f', background: '#fff2f0', borderRadius: '4px' }}>
            <h3>Something went wrong</h3>
            <p>{error.message}</p>
            {reset && (
                <button onClick={reset} style={{ marginTop: '0.5rem' }}>
                    Try again
                </button>
            )}
        </div>
    );
}
