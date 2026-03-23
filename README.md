# TanStack Repo Pattern (2026-ready)

This project implements a scalable React architecture using **TanStack Query v5**, **Vite**, **TypeScript**, and **MSW**.

## Tech Stack
- **React 19** + **Vite 6** + **TypeScript**
- **TanStack Query v5** (using `queryOptions`, `gcTime`, and object syntax)
- **MSW (Mock Service Worker)** for API mocking
- **CSS-in-JS/Vanilla CSS** (minimal styling for the example)

## Architecture Highlights
- `src/lib/http.ts`: Lightweight `fetch` wrapper with typed responses and error handling.
- `src/modules/<feature>`:
  - `types.ts`: Domain models.
  - `repository.ts`: Data access layer (agnostic of the query library).
  - `keys.ts`: Centralized query keys to avoid magic strings.
  - `options.ts`: `queryOptions` factory for reusable query definitions.
  - `hooks.ts`: Thin custom hooks wrapping `useQuery` and `useMutation`.
- `src/query/queryClient.ts`: Centralized configuration for TanStack Query.
- `src/mocks/`: MSW handlers for a seamless local development experience.

## Getting Started

### 1. Install dependencies
```bash
pnpm install
```

### 2. Run in development
```bash
pnpm dev
```

### 3. Build for production
```bash
pnpm build
```

The MSW mocks are automatically initialized in development mode (`import.meta.env.DEV`).

## Features Example
- **Search**: Filter users by name/email (debounced by TanStack Query's staleTime/cache logic).
- **Details**: Fetch individual user data.
- **Mutations**: Update user name with manual cache update (`setQueryData`) and list invalidation (`invalidateQueries`).
- **DevTools**: Accessible in the bottom right corner (only in dev).
