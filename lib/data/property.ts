import { prisma } from '@/lib/prisma';
import { requireOrg } from '../session';


export async function getProperties(page: number, pageSize: number, search?: string) {
    const clean = search?.trim().replace(/^["']+|["']+$/g, '')
    const { orgId } = await requireOrg();

    const [properties, totalCount] = await Promise.all([
        prisma.property.findMany({
            where: {
                org_id: orgId,
                property_street_address: search ? { contains: clean, mode: "insensitive" as const } : undefined
            },
            include: { primary_contact: true },
            skip: (page - 1) * pageSize,
            take: pageSize
        }),
        prisma.property.count({ where: { org_id: orgId } })
    ])

    return { properties, totalCount }
}

export async function getProperty(pid: number) {
    const { orgId } = await requireOrg();
    return prisma.property.findFirst({ where: { pid, org_id: orgId } });
}