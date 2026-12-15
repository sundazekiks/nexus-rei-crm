import type { campaign } from "@/generated/prisma/browser";

export type PrimaryContact = {
    pcid: number;
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
    org_id: number;
};

export type Property = {
    pid: number;
    property_street_address: string;
    property_city: string;
    property_state: string;
    property_postcode: string;
    status_id: number | null;
    campaign_id: number | null;
    org_id: number;
    contact_id: number | null;
    primary_contact: PrimaryContact | null;
    campaign: campaign
};

