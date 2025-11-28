"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { sessionQueries } from "./session.queries";

interface SessionData {
    user: {
        id: string;
        email: string;
        name: string;
        roles: string[];
    };
    access_token: string;
    error?: string | null;
}

interface UseSessionReturn {
    data: SessionData | null;
    status: 'loading' | 'authenticated' | 'unauthenticated';
    isLoading: boolean;
    isError: boolean;
    refetch: () => void;
}

const fetchSession = async (): Promise<SessionData | null> => {
    const response = await fetch('/api/auth/session');

    if (!response.ok) {
        return null;
    }

    const sessionData = await response.json() as SessionData;

    // Check if there's a token refresh error
    if (sessionData?.error === 'RefreshAccessTokenError') {
        throw new Error('RefreshAccessTokenError');
    }

    return sessionData;
};

export function useSession(): UseSessionReturn {
    const router = useRouter();

    const {
        data: session,
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: sessionQueries.session(),
        queryFn: fetchSession,
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
        retry: (failureCount, error) => {
            // Don't retry on refresh token errors
            if (error?.message === 'RefreshAccessTokenError') {
                return false;
            }
            return failureCount < 3;
        },
    });

    // Handle token refresh errors
    useEffect(() => {
        if (error?.message === 'RefreshAccessTokenError') {
            console.warn('Token refresh failed, redirecting to signin');
            router.push('/auth/signin');
        }
    }, [error, router]);

    const status: 'loading' | 'authenticated' | 'unauthenticated' =
        isLoading
            ? 'loading'
            : session?.user
                ? 'authenticated'
                : 'unauthenticated';

    return {
        data: session ?? null,
        status,
        isLoading,
        isError,
        refetch: () => void refetch()
    };
}
