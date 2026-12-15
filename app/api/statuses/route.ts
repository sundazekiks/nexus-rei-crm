/* eslint-disable @typescript-eslint/no-unused-vars */

import { getStatuses } from "@/lib/data/statuses";
import { NextRequest, NextResponse } from "next/server";


export async function GET(request: NextRequest) {
    try {
        const { statuses, count } = await getStatuses();

        return NextResponse.json({
            statuses,
            totatCount: count
        })
    } catch (err) {
        console.error("GET /api/statuses failed: ", err);
        return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
    }
}