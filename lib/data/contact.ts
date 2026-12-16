import { prisma } from '@/lib/prisma';
import { requireOrg } from '../session';
import { Prisma } from '@/generated/prisma/client';
import { cacheResource, getCachedResource } from '../cache/cache';




export async function getContacts(page: number, pageSize: number, search?: string) {
    const clean = search?.trim().replace(/^["']+|["']+$/g, "") ?? "";

    const { orgId } = await requireOrg();

    // check cached 
    const isCached = await getCachedResource(orgId, 'contact', { page, pageSize, search: clean })

    if (isCached.hit) {
        return { contacts: isCached.data.contacts, totalCount: isCached.data.totalCount }
    }

    const where: Prisma.primary_contactWhereInput = {
        org_id: orgId,
        ...(clean ? {
            OR: [
                { first_name: { contains: clean, mode: "insensitive" } },
                { last_name: { contains: clean, mode: "insensitive" } },
                { phone: { contains: clean, mode: "insensitive" } },
                { email: { contains: clean, mode: "insensitive" } },
            ]
        } : {})
    }
    const [contacts, totalCount] = await Promise.all([
        prisma.primary_contact.findMany({
            where,
            orderBy: { pcid: "asc" },
            skip: (page - 1) * pageSize,
            take: pageSize
        }),
        prisma.primary_contact.count({ where })
    ])

    // save cache
    await cacheResource(orgId, 'contact', { page, pageSize, search: clean }, { contacts, totalCount })
    return { contacts, totalCount }
}

export async function getContact(cid: number) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { orgId } = await requireOrg();
    return await prisma.primary_contact.findFirst({ where: { pcid: cid } })
}