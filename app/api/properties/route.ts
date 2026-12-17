import { NextResponse, NextRequest } from "next/server";
import { getProperties, updatePropertyCampaign } from "@/lib/data/property";
import { addLead, type ILead } from "@/lib/helpers/lead";

const DEFAULT_PAGE_NUM = 1;
const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 50;

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = request.nextUrl;
        const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "", 10) || DEFAULT_PAGE_NUM);
        const pageSize = Math.min(
            MAX_PAGE_SIZE,
            Math.max(1, Number.parseInt(searchParams.get("pageSize") ?? "", 10) || DEFAULT_PAGE_SIZE)
        );
        const search = searchParams.get("search") ?? "";
        const { properties, totalCount } = await getProperties(page, pageSize, search);

        return NextResponse.json({
            properties: properties,
            totalPages: Math.ceil(totalCount / pageSize),
            totalCount
        });
    } catch (err) {
        // TODO : handle 401 errs from requireOrg
        console.error("GET /api/properties failed:", err);
        return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
    }
}
const FIELDS = [
    "property_street_address",
    "property_city",
    "property_state",
    "property_postcode",
    "first_name",
    "last_name",
    "phone",
    "email",
] as const;

function parseLead(body: unknown): ILead | null {
    if (typeof body !== "object" || body === null) return null;

    const input = body as Record<string, unknown>;
    const lead: Record<string, string> = {};

    for (const key of FIELDS) {
        const value = input[key];
        if (typeof value !== "string" || !value.trim()) return null;
        lead[key] = value.trim();
    }

    if (!/^\S+@\S+\.\S+$/.test(lead.email)) return null;

    return lead as unknown as ILead;
}

export async function POST(request: NextRequest) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
    }

    const lead = parseLead(body);
    if (!lead) {
        return NextResponse.json(
            { message: "All fields are required and email must be valid" },
            { status: 400 },
        );
    }

    try {
        const { property, contact, reusedContact } = await addLead(lead);

        return NextResponse.json(
            { property, contact, reusedContact },
            { status: 201 },
        );
    } catch (err) {
        // Unique constraint violation, if you add one on (org_id, email) / (org_id, phone)
        if (
            typeof err === "object" &&
            err !== null &&
            "code" in err &&
            err.code === "P2002"
        ) {
            return NextResponse.json(
                { message: "A matching lead already exists" },
                { status: 409 },
            );
        }

        // TODO: if requireOrg() throws on a missing session, return 401 here instead
        console.error("POST /api/leads failed: ", err);
        return NextResponse.json(
            { message: "Couldn't create the lead" },
            { status: 500 },
        );
    }
}

interface PropertyCampaignUpdateProps {
    selected: number
    leadId: number
}

export async function PUT(request: NextRequest) {
    let body: PropertyCampaignUpdateProps;
    try {
        body = await request.json();
        const update = await updatePropertyCampaign(Number(body.selected), Number(body.leadId));

        return NextResponse.json({ ...update, data: Date.now() })
    } catch (err) {
        console.error("PUT: /campaigns failed: ", err)
        return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
    }
}