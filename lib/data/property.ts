import { prisma } from '@/lib/prisma';
import { requireOrg } from '../session';
import { Prisma } from '@/generated/prisma/client';


export async function getProperties(page: number, pageSize: number, search?: string) {
    const clean = search?.trim().replace(/^["']+|["']+$/g, "") ?? "";

    const { orgId } = await requireOrg();

    const where: Prisma.propertyWhereInput = {
        org_id: orgId,
        ...(clean ? {
            OR: [
                { property_street_address: { contains: clean, mode: "insensitive" } },
                { property_city: { contains: clean, mode: "insensitive" } },
                { property_state: { contains: clean, mode: "insensitive" } },
                { property_postcode: { contains: clean, mode: "insensitive" } },
            ],
        } : {}),
    };

    const [properties, totalCount] = await Promise.all([
        prisma.property.findMany({
            where,
            include: { primary_contact: true, campaign: true, status: true },
            orderBy: { pid: "asc" },
            skip: (page - 1) * pageSize,
            take: pageSize
        }),
        prisma.property.count({ where })
    ])

    return { properties, totalCount }
}

export async function getProperty(pid: number) {
    const { orgId } = await requireOrg();
    return prisma.property.findFirst({ where: { pid, org_id: orgId } });
}