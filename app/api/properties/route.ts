import { NextResponse, NextRequest } from "next/server";
import { getProperties } from "@/lib/data/property";

const DEFAULT_PAGE_NUM = 1;
const DEFAULT_PAGE_SIZE = 10;


export async function GET(request: NextRequest) {
    try {
        const { searchParams } = request.nextUrl;
        const page = Number(searchParams.get("page") ?? DEFAULT_PAGE_NUM);
        const pagesize = Number(searchParams.get("pageSize") ?? DEFAULT_PAGE_SIZE);
        const search = searchParams.get("search") ?? "";
        const { properties, totalCount } = await getProperties(page, pagesize, search);

        return NextResponse.json({
            properties: properties,
            totalPages: Math.ceil(totalCount / pagesize)
        });
    } catch (err) {
        return NextResponse.json({ message: "did not work" }, { status: 400 })
    }
}