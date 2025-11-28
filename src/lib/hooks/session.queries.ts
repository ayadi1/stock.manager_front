/**
 * Query keys for session-related queries
 * This helps with cache invalidation and management
 */
export const sessionQueries = {
    all: ['session'] as const,
    session: () => [...sessionQueries.all] as const,
};
