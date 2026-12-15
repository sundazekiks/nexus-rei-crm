import { prisma } from '@/lib/prisma';
import { requireOrg } from '../session';


interface ICampaign {
    campaign_name: string
    type: 'Default Campaign' | 'Custom Campaign'
}


export async function getCampaigns() {
    const { orgId } = await requireOrg();
    const campaigns = await prisma.$queryRaw<ICampaign[]>`SELECT campaign_name, 'Default Campaign' as type FROM default_campaigns
                                            UNION ALL
                                            SELECT campaign_name, 'Custom Campaign' as type FROM campaign WHERE org_id = ${orgId}`;

    return { campaigns, count: campaigns.length }
}