import { NextResponse, NextRequest } from "next/server";
import { getProperties } from "@/lib/data/property";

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