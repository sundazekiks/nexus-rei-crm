/* eslint-disable @typescript-eslint/no-unused-vars */
import { cacheResource, getCachedResource, invalidateOrgResource } from '@/lib/cache/cache';
import { redis } from '@/lib/redis'

// org:{orgId}:{resource name}:{query}
// For invalidation
// org:{orgId}:{resource name}*



async function main() {
    // const cache = await cacheResource(123,
    //     'contacts',
    //     { page: 1, pageSize: 10, search: '' }, [{
    //         "pcid": 3,
    //         "first_name": "Liam",
    //         "last_name": "Santos",
    //         "phone": "0917-555-0101",
    //         "email": "liam.santos@example.com",
    //         "org_id": 33
    //     }]);
    // const cached = await getCachedResource(123,
    //     'contacts',
    //     { page: 1, pageSize: 10, search: '' });

    // console.log(cached)

    const stream = redis.scanStream({ match: '*', count: 100 });
    const keyToDel: string[] = []
    for await (const keys of stream) {
        if (keys.length > 0) {
            console.log('Found keys:', keys);
            // keyToDel.push(...keys)
        }
    }
    // await redis.del(...keyToDel)
    // await invalidateOrgResource(33, 'property')
}

main().then(async () => redis.disconnect()).catch(async (e) => {
    console.error(e);
    redis.disconnect();
    process.exit(1);
});