import { prisma } from "@/lib/prisma";
import { requireOrg } from "@/lib/session"

export interface ILead {
    property_street_address: string;
    property_city: string;
    property_state: string;
    property_postcode: string;
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
}

export async function addLead(lead: ILead) {
    const { orgId } = await requireOrg();

    return prisma.$transaction(async (tx) => {
        // 1. Reuse the contact if this org already has one with the same phone or email.
        //    org_id in the filter keeps one org from matching another org's contacts.
        const existing = await tx.primary_contact.findFirst({
            where: {
                org_id: orgId,
                OR: [{ phone: lead.phone }, { email: lead.email }],
            },
        });

        // 2. Otherwise create it
        const contact =
            existing ??
            (await tx.primary_contact.create({
                data: {
                    first_name: lead.first_name,
                    last_name: lead.last_name,
                    phone: lead.phone,
                    email: lead.email,
                    org_id: orgId,
                },
            }));

        // 3. The property needs the contact's id, so it must come after step 2
        const property = await tx.property.create({
            data: {
                property_street_address: lead.property_street_address,
                property_city: lead.property_city,
                property_state: lead.property_state,
                property_postcode: lead.property_postcode,
                org_id: orgId,
                contact_id: contact.pcid,
            },
        });

        return { property, contact, reusedContact: Boolean(existing) };
    });
}