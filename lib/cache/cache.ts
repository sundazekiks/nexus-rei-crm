import { redis } from '@/lib/redis';


// cache key pattern
// org:{orgId}:{resource name}:{query}

export function buildOrgCache(
    orgId: number,
    resource: string,
    query: Record<string, unknown> = {}
) {
    const sortedQuery = Object.keys(query)
        .sort()
        .map((k) => `${k}=${String(query[k])}`)
        .join('&');

    return sortedQuery
        ? `org:${orgId}:${resource}:${sortedQuery}`
        : `org:${orgId}:${resource}`;
}

export async function cacheResource<T>(orgId: number,
    resource: string,
    query: {
        page: number,
        pageSize: number,
        search: string
    },
    data: T
) {
    const key = buildOrgCache(orgId, resource, query);
    await redis.set(key, JSON.stringify(data), "EX", 300);
}

export async function getCachedResource(orgId: number,
    resource: string,
    query: {
        page: number,
        pageSize: number,
        search: string
    }) {
    const key = buildOrgCache(orgId, resource, query)
    const data = await redis.get(key);
    if (data === null) return { hit: false, data: null };

    return { hit: true, data: JSON.parse(data) }
}

export async function invalidateOrgResource(orgId: number, resource: string) {
    const pattern = `org:${orgId}:${resource}:*`;
    const keysToDelete: string[] = [];

    for await (const key of redis.scanStream({ match: pattern, count: 100 })) {
        keysToDelete.push(...key);
    }

    if (keysToDelete.length > 0) {

        await redis.del(...keysToDelete);
    }
}
