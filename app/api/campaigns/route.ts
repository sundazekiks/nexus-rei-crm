/* eslint-disable @typescript-eslint/no-unused-vars */
import { getCampaigns } from "@/lib/data/campaign";
import { requireOrg } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";


export async function GET(request: NextRequest) {
    try {
        const { campaigns, count } = await getCampaigns();

        return NextResponse.json({
            campaigns,
            totatCount: count
        })
    } catch (err) {
        console.error("GET /api/campaigns failed: ", err);
        return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
    }
}
