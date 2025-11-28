export type SuccessResult<T> = readonly [null, T];
export type ErrorResult<E = Error> = readonly [E, null];
export type TryCatchResult<T, E = Error> = SuccessResult<T> | ErrorResult<E>;

export async function asyncTryCatch<T, E = Error>(fn: Promise<T>): Promise<TryCatchResult<T, E>> {
    try {
        const result = await fn;

        return [null, result] as const;
    } catch (error) {
        return [error as E, null] as const;
    }
}

export function tryCatch<T, E = Error>(fn: () => T): TryCatchResult<T, E> {
    try {
        const result = fn();

        return [null, result] as const;
    } catch (error) {
        return [error as E, null] as const;
    }
}
