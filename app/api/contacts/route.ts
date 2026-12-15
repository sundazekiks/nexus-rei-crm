
import { getContacts } from "@/lib/data/contact";
import { NextRequest, NextResponse } from "next/server";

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
        const { contacts, totalCount } = await getContacts(page, pageSize, search);
        console.log("From contacts: ", 1)
        return NextResponse.json({ data: contacts, totalPages: Math.ceil(totalCount / pageSize), totalCount })

    } catch (err) {

        console.error("GET /api/contacts failed: ", err)
        return NextResponse.json({ message: "did not work" }, { status: 400 })
    }
}