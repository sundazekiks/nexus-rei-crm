import { prisma } from '@/lib/prisma';
import { requireOrg } from '../session';


interface IStatus {
    status_name: string
    type: 'Default Status' | 'Custom Status'
}

export async function getStatuses() {
    const { orgId } = await requireOrg();
    const statuses = await prisma.$queryRaw<IStatus[]>`SELECT status_name, 'Default Status' AS type FROM default_statuses
                                                        UNION ALL
                                                        SELECT status_name, 'Custom Status' AS type FROM status WHERE org_id = ${orgId}`;

    return { statuses, count: statuses.length }
}