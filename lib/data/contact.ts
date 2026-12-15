import { prisma } from '@/lib/prisma';
import { requireOrg } from '../session';
import { Prisma } from '@/generated/prisma/client';




export async function getContacts(page: number, pageSize: number, search?: string) {
    const clean = search?.trim().replace(/^["']+|["']+$/g, "") ?? "";

    const { orgId } = await requireOrg();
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
    return { contacts, totalCount }
}

export async function getContact(cid: number) {
    const { orgId } = await requireOrg();
    return await prisma.primary_contact.findFirst({ where: { pcid: cid } })
}