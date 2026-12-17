/* eslint-disable @typescript-eslint/no-unused-vars */
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getCampaigns } from "@/lib/data/campaign";


interface IAllCamps {
    name: string
    campaign: "Campaign" | "Status"
}

async function main() {
    const allOrgs = await prisma.organization.findFirst({
        where: { oid: 2 }
    })
    const defaults_camps = await prisma.$queryRaw<IAllCamps[]>`SELECT status_name AS name, 'Status' AS type FROM status WHERE org_id = ${allOrgs?.oid}
                                                    UNION ALL
                                                    SELECT campaign_name AS name, 'Campaign' AS type FROM campaign WHERE org_id = ${allOrgs?.oid}
                                                    UNION ALL 
                                                    SELECT campaign_name AS name, 'Campaign' AS type FROM default_campaigns;`;
    console.log(defaults_camps);
    console.log(allOrgs);
}

async function createOrg() {
    try {
        const result = await prisma.$transaction(async (tx) => {
            const org = await tx.organization.create({ data: { org_name: 'Users Group' } });
            const new_campaign = await tx.campaign.create({ data: { campaign_name: 'PPC - Website', org_id: org.oid } })
            const new_contact = await tx.primary_contact.create({
                data: {
                    first_name: 'Jabo',
                    last_name: 'Labs',
                    phone: '+1 202-0231',
                    email: 'jabo@gmail.com',
                    org_id: org.oid
                }
            });
            const new_prop = await tx.property.create({
                data: {
                    property_street_address: '123 Maple St',
                    property_city: 'Norfolk',
                    property_state: 'VA',
                    property_postcode: '12345',
                    contact_id: new_contact.pcid,
                    org_id: org.oid,
                    campaign_id: new_campaign.cid
                }
            })

        })
        console.log(result);
    }
    catch (err) {
        if (err instanceof PrismaClientKnownRequestError) {
            console.log(err)
        }
    }
}

async function getLead() {
    const property = await prisma.property.findFirst({
        where: { org_id: 9 },
        include: { campaign: true, primary_contact: true }
    })
    console.log(property)
}

// Transactional Creation of a Organization
async function orgCreation() {
    try {
        const creation = await prisma.$transaction(async (ctx) => {
            const org = await ctx.organization.create({ data: { org_name: 'Usersz Group' } });
            const user = await ctx.primary_contact.create({ data: { first_name: 'Travs', last_name: 'Abs', org_id: org.oid, phone: '123-123-1231' } });
        })
        console.log(creation)
    } catch (err) {
        if (err instanceof PrismaClientKnownRequestError) {
            console.log(err.meta?.driverAdapterError);

        }
    }
};


// Better Auth Account Creation
async function AccountCreation() {
    try {
        const response = await auth.api.signUpEmail({
            body: {
                name: 'Giorno',
                email: 'giorno@gmail.com',
                password: 'samokanimo',
            },
            // asResponse: true
        })
        console.log(response)
    } catch (err) {
        console.log(err)
    }
}

async function AccountSignIn() {
    try {
        const response = await auth.api.signInEmail({
            body: {
                email: "giorno@gmail.com",
                password: 'samokanimo'
            },
            // asResponse: true
        })
        console.log(response);
    } catch (err) {
        console.log(err)
    } finally {
        await auth.api.signOut()
    }
}

async function SessionChecker() {
    const session = await auth.api.getSession(
        { headers: await headers() }
    );
    console.log(session);
}

async function GetCampaigns() {
    await getCampaigns();
}

GetCampaigns().then(async () => await prisma.$disconnect()).catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});