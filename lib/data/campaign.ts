import { prisma } from '@/lib/prisma';
import { requireOrg } from '../session';


interface ICampaign {
    cid: number
    campaign_name: string
    type: 'Default Campaign' | 'Custom Campaign'
}


export async function getCampaigns() {
    const { orgId } = await requireOrg();
    const campaigns = await prisma.$queryRaw<ICampaign[]>`SELECT cid, campaign_name, 'Custom Campaign' as type FROM campaign WHERE org_id = ${orgId}`;

    return { campaigns, count: campaigns.length }
}