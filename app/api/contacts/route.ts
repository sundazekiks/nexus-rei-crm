import { auth } from "@/lib/auth";
import { getContacts } from "@/lib/data/contact";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect, RedirectType } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const contacts = await getContacts();
        return NextResponse.json({ message: "worked", contacts })
    } catch (err) {
        return NextResponse.json({ message: "did not work" }, { status: 400 })
    }
}