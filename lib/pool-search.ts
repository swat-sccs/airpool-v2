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
