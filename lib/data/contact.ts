import { prisma } from '@/lib/prisma';
import { requireOrg } from '../session';




export async function getContacts() {
    const { orgId } = await requireOrg();
    return await prisma.primary_contact.findMany({ where: { org_id: orgId } })
}

export async function getContact(cid: number) {
    const { orgId } = await requireOrg();
    return await prisma.primary_contact.findFirst({ where: { pcid: cid } })
}