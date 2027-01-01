import { normalizeTransportationType } from './transportation-types';

export function filterPoolsBySeats<T extends { availableSeats: number }>(
    pools: T[],
    minimumSeats: number,
): T[] {
    if (!minimumSeats) return pools;

    return pools.filter((pool) => pool.availableSeats >= minimumSeats);
}

export function filterPoolsByTransportation<T extends { transportationType: string }>(
    pools: T[],
    type: string,
): T[] {
    if (!type) return pools;

    const normalizedType = normalizeTransportationType(type);
    return pools.filter((pool) =>
        normalizeTransportationType(pool.transportationType) === normalizedType,
    );
}

export function filterPoolsByDestination<T extends { destination: string }>(
    pools: T[],
    query: string,
): T[] {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return pools;

    return pools.filter((pool) =>
        pool.destination.toLowerCase().includes(normalizedQuery),
    );
}

export function filterPoolsByDate<T extends { meetingTime: Date | string }>(
    pools: T[],
    date: string,
): T[] {
    if (!date) return pools;

    // Meeting times are stored as campus wall-clock times in UTC.
    return pools.filter((pool) =>
        new Date(pool.meetingTime).toISOString().slice(0, 10) === date,
    );
}
