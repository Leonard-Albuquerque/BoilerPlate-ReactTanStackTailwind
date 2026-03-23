export class HttpError extends Error {
    status: number;
    message: string;
    data?: any;

    constructor(status: number, message: string, data?: any) {
        super(message);
        this.name = 'HttpError';
        this.status = status;
        this.message = message;
        this.data = data;
    }
}

async function request<T>(
    url: string,
    config: RequestInit = {}
): Promise<T> {
    const response = await fetch(url, {
        ...config,
        headers: {
            'Content-Type': 'application/json',
            ...config.headers,
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new HttpError(response.status, response.statusText, errorData);
    }

    // Handle empty responses
    if (response.status === 204) {
        return {} as T;
    }

    return response.json();
}

export const http = {
    get: <T>(url: string, config?: RequestInit) =>
        request<T>(url, { ...config, method: 'GET' }),
    post: <T>(url: string, body?: any, config?: RequestInit) =>
        request<T>(url, { ...config, method: 'POST', body: JSON.stringify(body) }),
    put: <T>(url: string, body?: any, config?: RequestInit) =>
        request<T>(url, { ...config, method: 'PUT', body: JSON.stringify(body) }),
    patch: <T>(url: string, body?: any, config?: RequestInit) =>
        request<T>(url, { ...config, method: 'PATCH', body: JSON.stringify(body) }),
    delete: <T>(url: string, config?: RequestInit) =>
        request<T>(url, { ...config, method: 'DELETE' }),
};
