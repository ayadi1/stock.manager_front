import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Time in milliseconds after data is considered stale
            staleTime: 60 * 1000, // 1 minute
            // Time in milliseconds after which inactive queries are removed from cache
            gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
            // Refetch on window focus
            refetchOnWindowFocus: false,
            // Retry failed requests
            retry: 3,
            // Retry delay
            retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
        },
        mutations: {
            // Retry failed mutations
            retry: 1,
        },
    },
});
